// Local, bilingual portfolio content. All demonstration inputs and outputs are synthetic.
export const profile = {
 name: "Mahmood Shakir Hammood",
 github: "https://github.com/Mahmood-Hammood",
 // Add verified public links and a sanitized CV at public/documents/cv.pdf before publishing.
 linkedin: "", email: "", cv: ""
};
export const tr = (en,de) => ({en,de});
const t=tr;
const step=(en,de,tech,input,output,explainEN,explainDE)=>({name:t(en,de),tech,input,output,description:t(explainEN,explainDE)});
const scenario=(en,de,fields,outputs,resultEN,resultDE,tone="blue")=>({name:t(en,de),fields,outputs,result:t(resultEN,resultDE),tone});
const s=(en,de)=>t(en,de);
export const categories=[
 {id:"all",label:t("All projects","Alle Projekte")},
 {id:"ai",label:t("AI & LLMs","KI & LLMs")},
 {id:"automation",label:t("Automation","Automatisierung")},
 {id:"engineering",label:t("Engineering","Softwareentwicklung")}
];
import {watchdogSteps,watchdogScenarios} from './watchdog.js';
import {workflowProjects} from "./workflows.js";
const originalProjects=[
{
 id:"watchdog",category:"ai",title:"WatchDog",subtitle:t("AI-powered expense fraud detection","KI-gestützte Betrugserkennung bei Reisekosten"),context:t("Master's thesis · Research prototype","Masterarbeit · Forschungsprototyp"),icon:"shield",color:"blue",featured:true,
 summary:t("An intelligent pipeline for verifying travel expense documents using document recognition, language models, retrieval and fraud rules.","Eine intelligente Pipeline zur Prüfung von Reisekostenbelegen mit Texterkennung, Sprachmodellen, Retrieval und Betrugsregeln."),
 problem:t("Manual expense verification is time-consuming. Receipts vary in format, and inconsistencies can be difficult to identify.","Die manuelle Belegprüfung ist aufwendig. Belege haben unterschiedliche Formate und Unstimmigkeiten sind schwer zu erkennen."),
 solution:t("Extract structured information and compare relevant fields with the travel context and verification rules to support a review decision.","Strukturierte Informationen extrahieren und relevante Felder mit Reisekontext und Prüfregeln vergleichen, um eine Prüfentscheidung zu unterstützen."),
 decisions:t("Separate OCR, extraction and rule evaluation to make each stage inspectable. Retrieve relevant context with vector search rather than passing the entire knowledge base.","OCR, Extraktion und Regelprüfung trennen, damit jeder Schritt nachvollziehbar bleibt. Relevanten Kontext per Vektorsuche abrufen statt die gesamte Wissensbasis zu übergeben."),
 tech:["Python","docTR","LangChain","Azure OpenAI","GPT-4o","GPT-4.1-nano","GPT-5","Mistral Small","RAG","PostgreSQL","pgvector","Docker","Jupyter","Streamlit"], 
 steps:watchdogSteps,
 scenarios:watchdogScenarios,
 evidence:t("The thesis evaluated OCR/LLM extraction and RAG-based fraud detection. Exact benchmark figures are not included until verified against the thesis.","Die Masterarbeit evaluierte OCR-/LLM-Extraktion und RAG-basierte Betrugserkennung. Genaue Kennzahlen werden erst nach Prüfung der Arbeit ergänzt.")
},
{
 id:"research-paper",category:"ai",title:"Research Paper Q&A",subtitle:t("Document intelligence with RAG","Dokumentenanalyse mit RAG"),context:t("Personal project · Code prototype","Eigenprojekt · Codeprototyp"),icon:"book",color:"violet",featured:true,
 summary:t("Ask questions about research documents and generate responses grounded in retrieved passages.","Fragen zu Forschungsdokumenten stellen und Antworten auf Basis abgerufener Textpassagen erzeugen."),
 problem:t("Long research papers are hard to navigate when looking for a specific finding or method.","Lange Forschungsarbeiten erschweren die Suche nach konkreten Ergebnissen oder Methoden."),
 solution:t("Index document passages and retrieve relevant context for a language model to answer targeted questions.","Dokumentpassagen indexieren und relevanten Kontext für gezielte Antworten eines Sprachmodells abrufen."),
 decisions:t("Use retrieval instead of sending entire documents for every question. Keep document indexing separate from query-time retrieval.","Retrieval statt ganzer Dokumente pro Frage einsetzen. Dokumentindexierung und Abfrage trennen."),
 tech:["Python","Gemini","ChromaDB","RAG"],
 steps:[step("Document ingestion","Dokumentimport","PDF","Document","Chunks","Prepare research document passages.","Textpassagen vorbereiten."),step("Indexing","Indexierung","Embeddings · ChromaDB","Chunks","Index","Store searchable representations of passages.","Durchsuchbare Repräsentationen der Passagen speichern."),step("Question retrieval","Frage & Retrieval","Vector search","Question","Context","Find passages that relate to the selected question.","Passende Passagen zur ausgewählten Frage finden."),step("Answer generation","Antwortgenerierung","Gemini","Context","Answer","Generate an answer using the retrieved text.","Antwort anhand der abgerufenen Texte erzeugen.")],
 scenarios:[
 scenario("Research objective","Forschungsziel",{"Document":"Example RAG Study (fictional)","Question":"What is the main objective?"},["Section 1: This illustrative study explores retrieval grounding.","Indexed sample sections 1–3","Section 1 — Objective: assess grounding with retrieved text.","The study explores whether retrieved passages improve grounding."],"Answer generated from sample context","Antwort aus Beispielkontext"),
 scenario("Methodology","Methodik",{"Document":"Example RAG Study (fictional)","Question":"What methodology is used?"},["Section 2: Split documents and retrieve relevant passages.","Indexed sample sections 1–3","Section 2 — Method: chunk, index, retrieve, answer.","The illustrative method indexes passages and retrieves them for a query."],"Method explained","Methodik erläutert"),
 scenario("Limitations","Limitationen",{"Document":"Example RAG Study (fictional)","Question":"What are the limitations?"},["Section 3: Results depend on retrieval quality.","Indexed sample sections 1–3","Section 3 — Limitations: missing or irrelevant passages.","Poor retrieval can lead to incomplete or unsupported answers."],"Limitations identified","Limitationen identifiziert")],
 evidence:t("Working code prototype; the displayed paper and answers are fictional examples, not measured research results.","Funktionsfähiger Codeprototyp; die gezeigte Arbeit und Antworten sind fiktive Beispiele, keine gemessenen Forschungsergebnisse.")
},
{
 id:"medical-chatbot",category:"ai",title:"Medical Chatbot",subtitle:t("Knowledge-grounded conversational assistant","Wissensbasierter Chat-Assistent"),context:t("Personal project · RAG prototype","Eigenprojekt · RAG-Prototyp"),icon:"heart",color:"teal",
 summary:t("A retrieval-augmented chatbot that demonstrates access to a medical knowledge base.","Ein Retrieval-gestützter Chatbot, der den Zugriff auf eine medizinische Wissensbasis demonstriert."),
 problem:t("Language models alone may generate unsupported information. A knowledge base provides relevant context.","Sprachmodelle können unbelegte Informationen erzeugen. Eine Wissensbasis liefert relevanten Kontext."),
 solution:t("Retrieve relevant text from a vector index and use it to ground a response.","Relevanten Text aus einem Vektorindex abrufen und zur Fundierung der Antwort verwenden."),
 decisions:t("Separate document indexing from inference. In the portfolio, limit questions to fixed educational examples, not personal medical advice.","Dokumentindexierung von Inferenz trennen. Im Portfolio nur feste Lernbeispiele, keine persönliche medizinische Beratung."),
 tech:["Python","LangChain","Pinecone","RAG"],
 steps:[step("Question","Frage","Chat","Question","Query","Accept a predefined educational question.","Vordefinierte Lernfrage entgegennehmen."),step("Query processing","Abfrageverarbeitung","LangChain","Query","Embedding","Prepare the query for semantic search.","Abfrage für semantische Suche vorbereiten."),step("Knowledge retrieval","Wissensabruf","Pinecone","Embedding","Context","Retrieve relevant reference passages.","Relevante Referenzpassagen abrufen."),step("Grounded response","Fundierte Antwort","LLM","Context","Answer","Form a response grounded in the context.","Antwort anhand des Kontexts formulieren.")],
 scenarios:[scenario("Symptom vs diagnosis","Symptom und Diagnose",{"Question":"What is a symptom versus a diagnosis?"},["Selected sample question","Illustrative query representation","Sample glossary: symptom = experienced sign; diagnosis = identified condition.","A symptom is something experienced by a person; a diagnosis identifies a condition."],"Educational sample answer","Beispielantwort zu Lernzwecken"),scenario("Medical glossary","Medizinisches Glossar",{"Question":"What is medical terminology?"},["Selected sample question","Illustrative query representation","Sample glossary: terminology = specialized vocabulary.","Medical terminology is specialized vocabulary used to describe health concepts."],"Educational sample answer","Beispielantwort zu Lernzwecken")],
 evidence:t("A technical demonstration of RAG, not a medical service. No live answers or health data processing.","Technische RAG-Demonstration, kein medizinischer Dienst. Keine Live-Antworten oder Verarbeitung von Gesundheitsdaten.")
},
{
 id:"email-classifier",category:"automation",title:"Email Classifier Agent",subtitle:t("Intelligent inbox classification","Intelligente E-Mail-Klassifizierung"),context:t("Personal automation · n8n","Eigenprojekt · n8n"),icon:"mail",color:"orange",featured:true,
 summary:t("Automatically categorize incoming messages so teams can handle them more efficiently.","Eingehende Nachrichten automatisch kategorisieren, damit Teams sie effizienter bearbeiten können."),
 problem:t("Mixed email inboxes require repeated manual triage.","Gemischte Posteingänge erfordern wiederholte manuelle Zuordnung."),
 solution:t("Use an automation workflow to analyze message content and assign a category.","Nachrichten per Automatisierungsworkflow analysieren und Kategorien zuweisen."),
 decisions:t("Expose the input, classification and output as separate stages. Demo categories are illustrative pending workflow verification.","Eingabe, Klassifizierung und Ausgabe getrennt darstellen. Demokategorien sind beispielhaft bis zur Prüfung des Workflows."),
 tech:["n8n","AI Agents","Email automation"],
 steps:[step("Receive email","E-Mail empfangen","Trigger","Message","Payload","Read the incoming message payload.","Eingehende Nachricht lesen."),step("Prepare content","Inhalt vorbereiten","n8n","Payload","Text","Extract the subject and body for classification.","Betreff und Inhalt zur Klassifizierung extrahieren."),step("Classify","Klassifizieren","AI Agent","Text","Category","Determine a relevant category.","Passende Kategorie bestimmen."),step("Route result","Ergebnis weiterleiten","Workflow","Category","Output","Expose the assigned category for downstream handling.","Kategorie für nachgelagerte Verarbeitung bereitstellen.")],
 scenarios:[scenario("Sales enquiry","Vertriebsanfrage",{"Subject":"Product information","Body":"Could you send pricing details?"},["Received message","Product information | pricing details","Sales Inquiry",'{"category":"sales"}'],"Sales Inquiry","Vertriebsanfrage"),scenario("Support request","Supportanfrage",{"Subject":"Order issue","Body":"My order arrived damaged."},["Received message","Order issue | damaged","Customer Support",'{"category":"support"}'],"Customer Support","Kundensupport"),scenario("Finance message","Finanznachricht",{"Subject":"Invoice for December","Body":"Please find the invoice attached."},["Received message","Invoice | December","Finance",'{"category":"finance"}'],"Finance","Finanzen")],
 evidence:t("Workflow prototype. Sample classifications are not accuracy metrics.","Workflow-Prototyp. Beispielklassifizierungen sind keine Genauigkeitskennzahlen.")
},
{
 id:"invoice-intake",category:"automation",title:"Invoice Intake Agent",subtitle:t("Structured invoice processing","Strukturierte Rechnungsverarbeitung"),context:t("Personal automation · n8n","Eigenprojekt · n8n"),icon:"file",color:"blue",
 summary:t("An automated workflow for receiving invoices and producing structured data.","Automatisierter Workflow zum Empfangen von Rechnungen und Erzeugen strukturierter Daten."),
 problem:t("Manual invoice intake creates repetitive data entry work.","Manueller Rechnungseingang führt zu wiederholter Datenerfassung."),
 solution:t("Automate intake and extract structured invoice information for further processing.","Rechnungseingang automatisieren und strukturierte Informationen zur Weiterverarbeitung extrahieren."),
 decisions:t("Keep the intake payload and structured output visible for inspection and downstream integration.","Eingangsdaten und strukturierte Ausgabe für Prüfung und Integration sichtbar halten."),
 tech:["n8n","AI Agents","Document processing"],
 steps:[step("Receive invoice","Rechnung empfangen","Trigger","Invoice","Payload","Receive a sample invoice.","Beispielrechnung empfangen."),step("Process document","Dokument verarbeiten","Workflow","Payload","Content","Prepare document contents.","Dokumentinhalt vorbereiten."),step("Extract fields","Felder extrahieren","AI Agent","Content","Fields","Extract relevant invoice fields.","Relevante Rechnungsfelder extrahieren."),step("Structured output","Strukturierte Ausgabe","JSON","Fields","Record","Return structured data for further processing.","Strukturierte Daten zur Weiterverarbeitung ausgeben.")],
 scenarios:[scenario("Office supplies","Büromaterial",{"Invoice":"INV-DEMO-001","Vendor":"Example Supplies","Total":"€78.50"},["Received INV-DEMO-001","Example Supplies | 78.50 EUR","Vendor: Example Supplies; Amount: 78.50",'{"invoice":"INV-DEMO-001","vendor":"Example Supplies","amount":78.50,"currency":"EUR"}'],"Structured record ready","Strukturierter Datensatz bereit","green"),scenario("Software subscription","Software-Abonnement",{"Invoice":"INV-DEMO-002","Vendor":"Example Software","Total":"€29.00"},["Received INV-DEMO-002","Example Software | 29.00 EUR","Vendor: Example Software; Amount: 29.00",'{"invoice":"INV-DEMO-002","vendor":"Example Software","amount":29,"currency":"EUR"}'],"Structured record ready","Strukturierter Datensatz bereit","green")],
 evidence:t("Illustrative structured outputs. No invoices or attachments are uploaded.","Beispielhafte strukturierte Ausgaben. Keine Rechnungen oder Anhänge werden hochgeladen.")
},
{
 id:"crm-automation",category:"automation",title:"Lead & CRM Automation",subtitle:t("Automated lead management","Automatisiertes Lead-Management"),context:t("Personal automation · Make.com","Eigenprojekt · Make.com"),icon:"users",color:"teal",
 summary:t("Connect lead intake with a CRM workflow to reduce manual transfer of customer information.","Lead-Eingang mit einem CRM-Workflow verbinden, um manuelle Datenübertragung zu reduzieren."),
 problem:t("Lead information entered in one system may need to be manually transferred to another.","Lead-Informationen müssen häufig manuell zwischen Systemen übertragen werden."),
 solution:t("Map incoming lead fields into CRM-compatible records through an automation scenario.","Eingehende Lead-Felder über ein Automatisierungsszenario auf CRM-Datensätze abbilden."),
 decisions:t("Keep mapping and CRM destination separate, making the data transformation easy to inspect.","Mapping und CRM-Ziel trennen, damit die Datentransformation nachvollziehbar bleibt."),
 tech:["Make.com","HubSpot","Workflow integration"],
 steps:[step("Lead intake","Lead-Eingang","Trigger","Lead","Payload","Receive sample lead details.","Beispiel-Lead-Daten empfangen."),step("Field mapping","Feldzuordnung","Make.com","Payload","Mapped fields","Map input values to CRM-compatible fields.","Eingabewerte CRM-Feldern zuordnen."),step("CRM record","CRM-Datensatz","HubSpot","Mapped fields","Contact","Represent creation of a CRM contact.","Erstellung eines CRM-Kontakts darstellen.")],
 scenarios:[scenario("New lead","Neuer Lead",{"Name":"Demo Customer","Email":"demo@example.test","Company":"Example Studio"},["Lead received: Demo Customer","firstname: Demo | lastname: Customer | email: demo@example.test",'{"contact":"Demo Customer","status":"New lead"}'],"CRM record simulated","CRM-Datensatz simuliert","green"),scenario("Business enquiry","Geschäftsanfrage",{"Name":"Sample Partner","Email":"partner@example.test","Company":"Example Labs"},["Lead received: Sample Partner","firstname: Sample | lastname: Partner | email: partner@example.test",'{"contact":"Sample Partner","status":"New lead"}'],"CRM record simulated","CRM-Datensatz simuliert","green")],
 evidence:t("No actual HubSpot connection or contact creation occurs in the portfolio.","Im Portfolio erfolgt keine tatsächliche HubSpot-Verbindung oder Kontakterstellung.")
},
{
 id:"form-automation",category:"automation",title:"Form & Email Automation",subtitle:t("From form submission to confirmation","Von der Formularübermittlung zur Bestätigung"),context:t("Personal automation · Make.com","Eigenprojekt · Make.com"),icon:"form",color:"violet",
 summary:t("Automate form processing, spreadsheet recording and email confirmation.","Formularverarbeitung, Tabelleneinträge und E-Mail-Bestätigung automatisieren."),
 problem:t("Manual form handling delays confirmation and duplicates data entry.","Manuelle Formularverarbeitung verzögert Bestätigungen und verdoppelt Dateneingaben."),
 solution:t("Connect form responses, spreadsheet rows and confirmation messages in a single workflow.","Formularantworten, Tabellenzeilen und Bestätigungsnachrichten in einem Workflow verbinden."),
 decisions:t("Use a deterministic workflow with explicit field mapping and an observable confirmation step.","Deterministischen Workflow mit klarer Feldzuordnung und nachvollziehbarem Bestätigungsschritt verwenden."),
 tech:["Make.com","Google Forms","Google Sheets","Gmail"],
 steps:[step("Form submission","Formularübermittlung","Google Forms","Response","Payload","Receive a predefined form response.","Vordefinierte Formularantwort empfangen."),step("Map response","Antwort zuordnen","Make.com","Payload","Row data","Transform fields into the destination format.","Felder in das Zielformat umwandeln."),step("Store row","Zeile speichern","Google Sheets","Row data","Row","Simulate writing a spreadsheet row.","Schreiben einer Tabellenzeile simulieren."),step("Confirmation","Bestätigung","Gmail","Row","Email draft","Simulate producing a confirmation email.","Erzeugen einer Bestätigungs-E-Mail simulieren.")],
 scenarios:[scenario("Event registration","Veranstaltungsanmeldung",{"Name":"Example Guest","Email":"guest@example.test","Event":"Demo workshop"},["Form response received","Name | Email | Event","Example Guest | guest@example.test | Demo workshop","To: guest@example.test | You are registered (simulated)"],"Row and confirmation simulated","Zeile und Bestätigung simuliert","green"),scenario("Contact form","Kontaktformular",{"Name":"Sample Visitor","Email":"visitor@example.test","Message":"Please send information."},["Form response received","Name | Email | Message","Sample Visitor | visitor@example.test | Please send information.","To: visitor@example.test | Thank you for your enquiry (simulated)"],"Row and confirmation simulated","Zeile und Bestätigung simuliert","green")],
 evidence:t("No spreadsheet is updated and no email is sent from this demo.","Diese Demo aktualisiert keine Tabelle und versendet keine E-Mail.")
},
{
 id:"task-scheduler",category:"engineering",title:"AI Task Scheduler",subtitle:t("Neural combinatorial optimization","Neuronale kombinatorische Optimierung"),context:t("Master's project · Research prototype","Masterprojekt · Forschungsprototyp"),icon:"calendar",color:"teal",featured:true,
 summary:t("Explore neural network approaches for solving task scheduling problems.","Neuronale Ansätze zur Lösung von Aufgabenplanungsproblemen untersuchen."),
 problem:t("Allocating tasks efficiently under constraints is a combinatorial optimization problem.","Die effiziente Zuordnung von Aufgaben unter Nebenbedingungen ist ein kombinatorisches Optimierungsproblem."),
 solution:t("Investigate neural network architectures for generating scheduling decisions.","Neuronale Netzarchitekturen zur Erzeugung von Planungsentscheidungen untersuchen."),
 decisions:t("Compare neural scheduling approaches and make the scheduling output visually inspectable. The demo uses an illustrative example, not trained-model inference.","Neuronale Planungsansätze vergleichen und Ergebnisse visuell nachvollziehbar machen. Die Demo verwendet ein Beispiel, keine Modellinferenz."),
 tech:["Python","PyTorch","CNN","GCN","RNN","Pointer Networks"],
 steps:[step("Task input","Aufgabeneingabe","Task data","Tasks","Features","Represent tasks and processing durations.","Aufgaben und Bearbeitungsdauer darstellen."),step("Feature encoding","Merkmalskodierung","Neural networks","Features","Representation","Represent task relationships for scheduling.","Aufgabenbeziehungen für die Planung repräsentieren."),step("Scheduling decision","Planungsentscheidung","Pointer networks","Representation","Assignment","Represent a model's scheduling decision.","Planungsentscheidung eines Modells darstellen."),step("Schedule output","Planungsausgabe","Gantt visualization","Assignment","Schedule","Visualize the sample assignment and its makespan.","Beispielzuordnung und Gesamtdauer visualisieren.")],
 scenarios:[scenario("Five independent tasks","Fünf unabhängige Aufgaben",{"Tasks":"A: 3h · B: 3h · C: 2h · D: 2h · E: 4h","Resources":"3 identical workers"},["A=3, B=3, C=2, D=2, E=4","Illustrative task representation","A+C | B+D | E","Baseline makespan: 8h; example assignment: 5h"],"8h → 5h illustrative makespan","8h → 5h beispielhafte Gesamtdauer","green")],
 evidence:t("The displayed schedule is a synthetic teaching example, not a measured benchmark. The original academic project explored neural approaches to scheduling.","Der gezeigte Plan ist ein synthetisches Lehrbeispiel, kein gemessener Benchmark. Das akademische Projekt untersuchte neuronale Planungsansätze.")
}
];

export const projects=[...originalProjects.filter(p=>p.category!=="automation"),...workflowProjects];
