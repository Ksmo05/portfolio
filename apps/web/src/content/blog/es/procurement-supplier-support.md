---
title: "Procurement Supplier Support: gestión de incidencias entre SAP S/4HANA y SAP Ariba"
description: "Cómo organizo el diagnóstico y seguimiento de incidencias de compras entre SAP S/4HANA y SAP Ariba y mido qué porcentaje se resuelve fuera de Ariba."
date: "2026-12-27"
category: "Compras"
tags:
  - Procure-to-Pay
  - Mejora de procesos
  - Transformación digital
  - Análisis de datos
  - SAP S/4HANA
  - SAP Ariba
featuredProject: "Procurement Supplier Support"
featuredImage: "/blog/procurement-supplier-support.webp"
featuredImageAlt: "Fichas de incidencias de compras, una lupa sobre un flujograma y un panel con gráficos y un reloj."
---

*Una herramienta personal para seguir cada incidencia de compras desde el registro hasta la resolución y entender por qué algunos casos se cierran fuera de SAP Ariba.*

## 1. Qué problema quería resolver

Durante mis primeros tres meses en Procurement en Palladium Hotel Group desarrollé **Procurement Supplier Support**. Quería reunir en un mismo lugar la información que necesito para gestionar incidencias del ciclo Procure-to-Pay (P2P) que implican a SAP S/4HANA y SAP Ariba.

La dificultad está en que **el sistema en el que se detecta una incidencia no siempre indica dónde se originó**. Para orientar el diagnóstico necesito relacionar lo que observo en ambas plataformas con la etapa del proceso de compras en la que se ha producido el problema.

## 2. Qué me aporta la herramienta

Al retomar una incidencia puedo distinguir qué se ha comunicado, qué he comprobado y qué queda pendiente. Una vez resuelta, puedo recuperar el razonamiento que me llevó a la solución y utilizarlo como referencia en futuras revisiones.

## 3. Cómo diseñé el flujo de resolución

Primero elaboré un **flujograma en draw.io** para definir qué comprobar en cada paso y qué decisión tomar según el resultado. A partir de ese diseño, utilicé Copilot como apoyo para generar código HTML y JavaScript, que después llevé a Visual Studio Code.

- **Formulario guiado.** Estructura el registro, la clasificación y las comprobaciones necesarias para avanzar en la resolución.
- **Base de conocimiento.** Me permite relacionar incidencias poco habituales con casos ya resueltos y valorar qué parte del diagnóstico anterior sigue siendo útil.
- **Panel de seguimiento.** Reúne cuatro indicadores para analizar la carga de trabajo, los tiempos de resolución y el uso de Ariba.

## 4. Cómo gestiono una incidencia entre ambos sistemas

Empiezo por identificar en qué etapa del ciclo P2P se detectó la incidencia. Después, el flujo me guía para contrastar la información que consulto en SAP S/4HANA y en SAP Ariba. Con ese contraste puedo acotar dónde surge la discrepancia y decidir qué revisar a continuación.

Al cerrar el caso, distingo la causa identificada de la vía de resolución. **Consultar SAP S/4HANA durante el diagnóstico no significa que la incidencia se haya resuelto fuera de Ariba.** Para el indicador cuenta si utilicé Ariba para resolverla.

La herramienta organiza el análisis y el seguimiento. Las comprobaciones en ambas plataformas y las decisiones de resolución las realizo yo.

## 5. Qué mide el panel

- **Incidencias abiertas:** número de casos pendientes de resolución.
- **Tiempo de resolución:** cuánto se tarda en resolver cada incidencia.
- **Proveedores con más incidencias abiertas:** dónde se concentra el trabajo pendiente, sin atribuir al proveedor la causa de la incidencia.
- **Porcentaje de incidencias resueltas fuera de SAP Ariba:** de cada 100 incidencias resueltas, cuántas se cerraron sin utilizar Ariba.

## 6. Por qué quiero reducir las resoluciones fuera de Ariba

**Mi objetivo es que cada vez se resuelvan menos incidencias fuera de SAP Ariba.** El porcentaje me permite seguir ese objetivo. Para entender qué dificulta el uso de la plataforma, vuelvo a los casos resueltos fuera de ella y reviso qué obstáculos se repiten.

## 7. Qué aprendí al diseñarla

Aprendí a analizar el tiempo de resolución y el uso de Ariba en conjunto. Resolver una incidencia más rápido no implica aprovechar mejor la plataforma. Por eso, al valorar una mejora, me interesa saber si permite resolver más casos en Ariba sin alargar los plazos.

## 8. Qué formación podría prevenir nuevas incidencias

Mi siguiente paso será revisar los casos que se repiten y decidir qué formación sería más útil para proveedores y usuarios internos.

Después compararía la frecuencia de esas incidencias antes y después de cada sesión para ver si se repiten menos.

> **Alcance y confidencialidad.** Este caso describe una iniciativa personal, no una implantación oficial de Palladium Hotel Group. No se incluyen datos de proveedores, documentos, cifras, capturas, código ni procedimientos internos de la empresa.
