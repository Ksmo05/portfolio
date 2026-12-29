"""Regression tests for the portfolio widget. Run with python -m unittest."""
import secrets
import sqlite3
import tempfile
import unittest
from contextlib import closing
from io import BytesIO
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient
from openpyxl import load_workbook

import app


class ChatMetricsTests(unittest.TestCase):
    def setUp(self):
        directory = self.enterContext(tempfile.TemporaryDirectory())
        self.db = Path(directory) / "inbox.db"
        self.auth = ("test-admin", secrets.token_urlsafe(32))
        self.enterContext(patch.object(app.settings, "dashboard_username", self.auth[0]))
        self.enterContext(patch.object(app.settings, "dashboard_password", self.auth[1]))
        self.enterContext(patch.object(app.settings, "database_path", self.db))
        self.enterContext(patch.object(app, "get_openai_client", return_value=None))
        self.enterContext(patch.object(app, "fetch_ga4_analytics", return_value={}))
        self.notify = self.enterContext(patch.object(app, "send_email_notification", return_value="skipped"))
        self.client = self.enterContext(TestClient(app.app))

    def submit(self, question, language="es", **fields):
        response = self.client.post("/api/inbox", json={
            "source": "portfolio-chat-widget", "locale": language, "message": question,
            "name": "Website Visitor", "messages": [], **fields,
        })
        self.assertEqual(response.status_code, 200)
        return response.json()["message"]

    def metrics(self):
        response = self.client.get("/api/dashboard/messages", auth=self.auth)
        self.assertEqual(response.status_code, 200)
        return response.json()["chat_analytics"]

    def test_admin_routes_require_authentication(self):
        private_routes = [
            "/", "/dashboard", "/api/messages", "/api/threads", "/api/threads/1",
            "/api/dashboard/messages", "/api/dashboard/analytics", "/api/dashboard/export.xlsx",
            "/api/dashboard/summary", "/api/dashboard/metrics", "/api/dashboard/combined-insights",
            "/api/debug/chat-persistence", "/api/debug/email", "/api/debug/health",
            "/docs", "/openapi.json", "/redoc", "/static/dashboard.js",
        ]
        for path in private_routes:
            with self.subTest(path=path):
                response = self.client.get(path, follow_redirects=False)
                self.assertEqual(response.status_code, 401)
                self.assertIn("Basic", response.headers["www-authenticate"])
                self.assertIn("no-store", response.headers["cache-control"])
        for invalid in [(self.auth[0], "invalid"), ("not-admin", self.auth[1])]:
            self.assertEqual(self.client.get("/", auth=invalid).status_code, 401)
        self.assertEqual(self.client.get("/", headers={"Authorization": "Basic !"}).status_code, 401)

    def test_admin_read_access_is_private_and_same_origin(self):
        posted = self.submit("¿Qué proyectos tiene Carlos?")
        for path in ["/", "/static/dashboard.js", "/api/messages", "/api/threads",
                     f"/api/threads/{posted['thread_id']}", "/api/debug/health", "/api/dashboard/export.xlsx"]:
            with self.subTest(path=path):
                response = self.client.get(path, auth=self.auth, headers={"Origin": "https://carlossm.com"})
                self.assertEqual(response.status_code, 200)
                self.assertNotIn("access-control-allow-origin", response.headers)
                self.assertIn("no-store", response.headers["cache-control"])
                self.assertNotIn(self.auth[1].encode(), response.content)
        redirect = self.client.get("/dashboard", auth=self.auth, follow_redirects=False)
        self.assertEqual(redirect.status_code, 307)
        self.assertEqual(redirect.headers["location"], "/")

    def test_missing_credentials_lock_admin_but_not_public_services(self):
        for key in ["dashboard_username", "dashboard_password"]:
            with patch.object(app.settings, key, ""):
                self.assertEqual(self.client.get("/", auth=self.auth).status_code, 503)
                self.assertEqual(self.client.get("/api/messages").status_code, 503)
                self.assertEqual(self.client.head("/health").status_code, 200)
                health = self.client.get("/health")
                self.assertEqual(set(health.json()), {"status", "timestamp"})
                self.assertEqual(health.json()["status"], "ok")
                self.assertTrue(self.submit("Hola")["saved"])
        self.assertEqual(self.metrics()["total_interactions"], 2)

    def test_public_chat_cors_does_not_grant_admin_access(self):
        origin = "https://carlossm.com"
        headers = {"Origin": origin, "Access-Control-Request-Method": "POST",
                   "Access-Control-Request-Headers": "content-type"}
        preflight = self.client.options("/api/inbox", headers=headers)
        self.assertEqual(preflight.status_code, 200)
        self.assertEqual(preflight.headers["access-control-allow-origin"], origin)
        self.assertNotIn("access-control-allow-credentials", preflight.headers)
        self.assertEqual(self.client.options("/api/messages", headers=headers).status_code, 401)
        response = self.client.post("/api/inbox", headers={"Origin": origin}, json={
            "message": "What is Procurement Supplier Support?", "locale": "en", "source": "portfolio-chat-widget",
        })
        self.assertEqual(response.headers["access-control-allow-origin"], origin)
        self.assertTrue(response.json()["message"]["saved"])
        self.assertEqual(self.metrics()["section_counts"]["view_projects"], 1)

    def test_widget_prompts_persist_and_match_export(self):
        prompts = {
            "en": [
                "Show me Carlos' most relevant projects and explain how they relate to operations, data and practical AI.",
                "Tell me about Carlos' professional profile, experience and main strengths in operations and business support.",
                "What type of role or team could Carlos contribute to most, based on his background?",
                "I would like to contact Carlos to discuss an opportunity or project.",
            ],
            "es": [
                "Muéstrame los proyectos más relevantes de Carlos y explica cómo se relacionan con operaciones, datos e IA práctica.",
                "Cuéntame el perfil profesional de Carlos, su experiencia y sus puntos fuertes en operaciones y soporte de negocio.",
                "¿Qué tipo de rol o equipo podría aprovechar mejor el perfil de Carlos según su trayectoria?",
                "Quiero contactar con Carlos para hablar de una oportunidad o proyecto.",
            ],
        }
        for language, questions in prompts.items():
            for question, goal in zip(questions, ("projects", "profile", "role-fit", "contact"), strict=True):
                with self.subTest(question=question):
                    message = self.submit(question, language)
                    self.assertTrue(message["saved"])
                    self.assertEqual(message["conversation_goal"], goal)
                    self.assertEqual(message["language"], language)
                    self.assertEqual(bool(message["whatsapp_url"]), goal == "contact")

        app.init_db()
        with closing(sqlite3.connect(self.db)) as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM messages WHERE email_status='skipped'").fetchone()[0], 8)
        analytics = self.metrics()
        self.assertEqual(analytics["total_interactions"], 8)
        self.assertEqual(analytics["section_counts"], {
            "view_projects": 2, "about": 2, "role_strengths": 2, "contact": 2, "other": 0,
        })
        self.assertEqual(analytics["whatsapp_link_sent_count"], 2)
        fallback = self.client.get("/api/messages", auth=self.auth).json()["items"]
        self.assertEqual(sum(m["whatsapp_handoff"] for m in fallback), 2)
        self.assertEqual(sum(m["conversation_goal"] == "role-fit" for m in fallback), 2)

        report = self.client.get("/api/dashboard/export.xlsx", auth=self.auth)
        with closing(load_workbook(BytesIO(report.content), read_only=True)) as book:
            counts = {row[1]: row[2] for row in book["Overview"].values}
            self.assertEqual(counts["Total chat interactions"], 8)
            self.assertEqual(counts["Spanish interactions"], 4)
            self.assertEqual(counts["English interactions"], 4)
            self.assertEqual(counts["WhatsApp link sent count"], 2)

    def test_restart_preserves_form_sources_without_counting_them(self):
        self.submit("Hola")
        self.submit("Consulta", source="contact-form", email="visitor@example.org")
        self.submit("Consulta", source="portfolio-vercel", email="visitor@example.org")
        self.assertFalse(self.submit("")["saved"])
        self.assertEqual(self.notify.call_count, 3)
        app.init_db()
        self.assertEqual(self.metrics()["total_interactions"], 1)
        with closing(sqlite3.connect(self.db)) as db:
            sources = [r[0] for r in db.execute("SELECT source FROM messages WHERE user_email IS NOT NULL")]
        self.assertCountEqual(sources, ["contact-form", "portfolio-vercel"])

    def test_response_does_not_disclose_other_visitors_in_shared_thread(self):
        self.submit("Hola, soy visitante privado.")
        response = self.client.post("/api/inbox", json={"locale": "es", "message": "Hola, soy otra persona."})
        self.assertEqual(response.json()["thread"]["message_count"], 2)
        self.assertNotIn("visitante privado", response.text)

    def test_professional_profile_and_dates(self):
        for question, lang, expected, excluded in (
            ("¿Dónde trabaja Carlos actualmente?", "es", "Palladium Hotel Group", "rpc España"),
            ("What is his current role?", "en", "Procurement Key User Sr.Advisor EMEA", "rpc España"),
            ("¿Qué hacía en rpc España?", "es", "septiembre de 2026", "actualmente"),
            ("Where did he work before Palladium?", "en", "rpc España", "currently"),
            ("¿Dónde trabajó antes de rpc?", "es", "Endesa", "rpc España"),
            ("Does he use SAP Ariba?", "en", "SAP S/4HANA", "WhatsApp"),
            ("¿Qué herramientas digitales maneja?", "es", "SAP Ariba", "WhatsApp"),
            ("Does he write code?", "en", "AI support", "WhatsApp"),
        ):
            with self.subTest(question=question):
                message = self.submit(question, lang)
                self.assertIn(expected, message["reply_text"])
                self.assertNotIn(excluded, message["reply_text"])
        self.assertEqual(self.metrics()["total_interactions"], 8)

    def test_procurement_role_and_dashboard(self):
        for question, lang, goal, expected in (
            ("¿Cómo gestiona Carlos las incidencias de compras en SAP?", "es", "profile", "prioridad"),
            ("How does Carlos handle purchasing issues in SAP?", "en", "profile", "IT"),
            ("¿Qué pasa cuando escala una incidencia a IT?", "es", "profile", "hasta que se resuelve"),
            ("How does he provide supplier support at Palladium?", "en", "profile", "payment status"),
            ("¿Cómo se incorpora un proveedor?", "es", "profile", "homologación"),
            ("How does Carlos follow up on purchase requests?", "en", "profile", "Finance"),
            ("¿Da formación a usuarios?", "es", "profile", "guías"),
            ("What does he do with master data?", "en", "profile", "Master Data Advisor"),
            ("¿Qué aporta como key user de compras?", "es", "role-fit", "Qlik Sense"),
            ("Is Carlos a good fit for a procurement key user role?", "en", "role-fit", "Palladium"),
            ("¿Qué mide el panel de incidencias?", "es", "projects", "fuera de SAP Ariba"),
            ("What does the incident dashboard measure?", "en", "projects", "outside SAP Ariba"),
        ):
            with self.subTest(question=question):
                message = self.submit(question, lang)
                self.assertIn(expected, message["reply_text"])
                self.assertEqual(message["language"], lang)
                self.assertEqual(message["conversation_goal"], goal)
                self.assertFalse(message["whatsapp_url"])
        contact = self.submit("¿Cómo puedo contactar con Carlos por SAP Ariba?")
        self.assertTrue(contact["whatsapp_url"])
        analytics = self.metrics()
        self.assertEqual(analytics["section_counts"], {
            "about": 8, "role_strengths": 2, "view_projects": 2, "contact": 1, "other": 0,
        })
        self.assertEqual(analytics["whatsapp_link_sent_count"], 1)

    def test_job_requirements_are_not_credentials(self):
        for question, lang, expected in (
            ("Does he use Jira?", "en", "does not confirm"),
            ("¿Utiliza Jira en Palladium?", "es", "no confirma"),
            ("What languages does he speak?", "en", "does not specify"),
            ("¿Habla italiano y portugués?", "es", "No consta"),
        ):
            with self.subTest(question=question):
                message = self.submit(question, "es" if lang == "en" else "en")
                self.assertEqual(message["language"], lang)
                self.assertIn(expected, message["reply_text"])
                self.assertFalse(message["whatsapp_handoff"])

    def test_english_course_is_in_progress_not_a_c1_credential(self):
        for question, lang, goal in (
            ("¿Qué nivel de inglés tiene Carlos?", "es", "Su objetivo es alcanzar el C1"),
            ("Does Carlos have C1 already?", "en", "His goal is to reach C1"),
            ("¿Qué estudia en Easy Peasy?", "es", "está cursando"),
            ("What is his educational background?", "en", "currently taking"),
        ):
            with self.subTest(question=question):
                message = self.submit(question, lang)
                self.assertIn("Easy Peasy", message["reply_text"])
                self.assertIn("B2", message["reply_text"])
                self.assertIn(goal, message["reply_text"])
                self.assertEqual(message["conversation_goal"], "profile")
                self.assertFalse(message["whatsapp_handoff"])

    def test_switch_from_personal_tool_to_employer(self):
        project = self.submit("Tell me about Procurement Supplier Support.", "en")
        history = [{"role": "assistant", "content": project["reply_text"]}]
        question = "How does he track supplier onboarding at Palladium?"
        reply = self.submit(question, "en", messages=history)
        self.assertIn("qualification", reply["reply_text"])
        self.assertNotIn("/blog/", reply["reply_text"])
        previous = self.submit("¿Qué hacía con los proveedores en rpc España?")
        self.assertIn("rpc España", previous["reply_text"])
        self.assertNotIn("Palladium", previous["reply_text"])

    def test_training_depends_on_conversation_context(self):
        for question, goal, expected in (
            ("¿Qué hace Carlos en Palladium?", "profile", "en línea"),
            ("¿Qué mide el panel de incidencias?", "projects", "siguiente paso"),
        ):
            with self.subTest(question=question):
                first = self.submit(question)
                history = [{"role": "assistant", "content": first["reply_text"]}]
                reply = self.submit("¿Y la formación?", messages=history)
                self.assertEqual(reply["conversation_goal"], goal)
                self.assertIn(expected, reply["reply_text"])
        outside = self.submit("¿Qué porcentaje se resuelve fuera de Ariba?")
        self.assertIn("sin alargar los plazos", outside["reply_text"])
        self.assertNotRegex(outside["reply_text"], r"\d+\s*%")

    def test_supplier_case_history_and_dashboard(self):
        for language, prompts in (
            ("es", [
                ("Muéstrame los proyectos más relevantes de Carlos", "Procurement Supplier Support"),
                ("Cuéntame el primero", "SAP S/4HANA"),
                ("¿Qué mide el panel?", "fuera de SAP Ariba"),
                ("¿Cómo lo desarrolló?", "draw.io"),
                ("¿Es oficial de Palladium?", "no una implantación oficial"),
                ("¿Cuál es el siguiente paso?", "proveedores y usuarios internos"),
            ]),
            ("en", [
                ("Tell me about Procurement Supplier Support", "SAP S/4HANA"),
                ("What does the dashboard measure?", "outside SAP Ariba"),
                ("How did he build it?", "Copilot"),
                ("Does it automatically connect to SAP?", "personal initiative"),
                ("What are the next steps?", "suppliers and internal users"),
            ]),
        ):
            history = []
            for question, expected in prompts:
                with self.subTest(question=question):
                    history.append({"role": "user", "content": question})
                    message = self.submit(question, language, messages=history[-4:])
                    self.assertTrue(message["saved"])
                    self.assertEqual(message["language"], language)
                    self.assertEqual(message["conversation_goal"], "projects")
                    self.assertFalse(message["whatsapp_handoff"])
                    answer = message["reply_text"]
                    self.assertIn(expected, answer)
                    if len(history) > 1 or language == "en":
                        self.assertIn(f"/{language}/blog/procurement-supplier-support", answer)
                    history.append({"role": "assistant", "content": answer})

        self.assertEqual(self.metrics()["section_counts"]["view_projects"], 11)
        self.assertEqual(self.metrics()["whatsapp_link_sent_count"], 0)
        other = self.submit("Where does Carlos work?", "en", messages=history[-2:])
        self.assertIn("Palladium Hotel Group", other["reply_text"])
        self.assertNotIn("/blog/", other["reply_text"])

    def test_failed_commit_does_not_acknowledge_or_notify(self):
        class FailedCommit(sqlite3.Connection):
            def commit(self):
                raise sqlite3.OperationalError("simulated commit failure")

        def connect():
            connection = sqlite3.connect(self.db, factory=FailedCommit)
            connection.row_factory = sqlite3.Row
            return connection

        with patch.object(app, "get_connection", side_effect=connect), self.assertLogs(app.logger, "ERROR"):
            message = self.submit("Hola")
        self.assertFalse(message["saved"])
        self.assertIsNone(message["id"])
        self.notify.assert_not_called()
        self.assertEqual(self.metrics()["total_interactions"], 0)
