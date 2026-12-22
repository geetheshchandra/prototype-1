import type { LearningCard } from "../../../types/curriculum";

export const LLM_CHAPTER_10_CARDS: LearningCard[] = [
  // =========================================================================
  // 10.1 Introduction to Argilla
  // =========================================================================
  {
    id: "llm-10-1-intro",
    courseId: "llm-course",
    chapterNumber: 10,
    unitCode: "10.1",
    unitTitle: "Introduction to Argilla",
    hook: "Better models start with curated data—not just bigger architectures.",
    intuition: "Argilla turns raw unstructured text into annotated, high-quality datasets for NLP and LLMs.",
    builder: "Workflow: deploy Argilla -> configure Settings -> annotate UI -> export to Hub.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an Argilla capability to see how it upgrades your dataset:",
      items: [
        { label: "Structure Raw Text", output: "Turn unstructured documents into labeled NLP records" },
        { label: "Curate & Fix Labels", output: "Load pre-annotations and correct noisy Hub labels" },
        { label: "LLM & Multimodal Feedback", output: "Gather human preference & response ratings" },
        { label: "Team Collaboration", output: "Invite domain experts or crowdsource via HF OAuth" },
      ],
    },
    reference: {
      hfTitle: "10.1 Introduction to Argilla (Curate High-Quality Datasets)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter10/1",
      cardlets: [
        "High-performing models depend on high-quality, domain-relevant data. Off-the-shelf Hub datasets often don't match your specific use case or contain noisy labels.",
        "With Argilla you can: (1) turn unstructured data into structured NLP datasets, (2) curate low-quality datasets into high-quality ones, (3) gather human feedback for LLMs and multimodal models, and (4) collaborate with domain experts or crowdsource annotations.",
        "Note on synthetic data: Argilla pairs with `distilabel` (for generating synthetic datasets) while Argilla itself focuses on human review, annotation, and curation."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 10.2 Set Up Your Argilla Instance
  // =========================================================================
  {
    id: "llm-10-2-setup",
    courseId: "llm-course",
    chapterNumber: 10,
    unitCode: "10.2",
    unitTitle: "Set Up Your Argilla Instance",
    hook: "Deploy an Argilla server in minutes—and keep your annotations safe.",
    intuition: "Host Argilla on Hugging Face Spaces with persistent storage or locally via Docker.",
    builder: "Install argilla SDK, connect rg.Argilla(api_url, api_key), and verify client.me.",
    stage: {
      kind: "compare-pair",
      leftTitle: "HF Spaces Deployment",
      leftSubtitle: "One-click template · enable Persistent Storage · HF OAuth",
      rightTitle: "Python SDK Connection",
      rightSubtitle: "rg.Argilla(api_url, api_key) · HF_TOKEN only if private",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "10.2 Set Up Your Argilla Instance",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter10/2",
      cardlets: [
        "Deployment options: launch an Argilla Space on Hugging Face Spaces (quickest) or run locally using Docker.",
        "Important Spaces setting: enable **Persistent storage** in Space Settings so annotations aren't lost when the Space pauses or restarts.",
        "Install the Python SDK with `pip install argilla`. Gather your **API URL** (Space Direct URL `https://<user>-<space>.hf.space` via Embed this Space) and **API key** (under 'My Settings' inside the Argilla UI).",
        "Pass `headers={'Authorization': f'Bearer {HF_TOKEN}'}` with a write-permission HF Access Token **only** if your Space is private (not needed for public Spaces or local Docker). Verify connectivity by calling `client.me`."
      ],
      codeSnippet: `# !pip install argilla
import argilla as rg

HF_TOKEN = "..."  # Only required for private Hugging Face Spaces
client = rg.Argilla(
    api_url="https://your-user-argilla.hf.space",
    api_key="your-argilla-api-key",
    headers={"Authorization": f"Bearer {HF_TOKEN}"},  # omit for public/local
)

# Verify connection returns your Argilla user
client.me`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 10.3 Load Your Dataset to Argilla
  // =========================================================================
  {
    id: "llm-10-3-load-dataset",
    courseId: "llm-course",
    chapterNumber: 10,
    unitCode: "10.3",
    unitTitle: "Configure & Load Datasets to Argilla",
    hook: "One dataset can teach both document classification and entity spans.",
    intuition: "Define fields for raw content and questions for every label or span task.",
    builder: "Combine TextField, LabelQuestion, and SpanQuestion in rg.Settings; map pre-annotations.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Load Hub Data", detail: "load_dataset('SetFit/ag_news', split='train')" },
        { label: "2. Define Fields", detail: "rg.TextField(name='text') (text/chat/image)" },
        { label: "3. Define Questions", detail: "LabelQuestion + SpanQuestion(field='text')" },
        { label: "4. Log + Pre-Map", detail: "records.log(data, mapping={'label_text': 'label'})" },
      ],
    },
    reference: {
      hfTitle: "10.3 Load Your Dataset to Argilla",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter10/3",
      cardlets: [
        "Running example uses `SetFit/ag_news` (`text`, `label`, `label_text` across 120k train rows) for two simultaneous tasks: topic classification and Named Entity Recognition.",
        "**Fields** (`rg.TextField`, chat, image, etc.) define the data shown to annotators—you can use multiple fields per record (unlike metadata, which is for filtering/sorting).",
        "**Questions** define annotation tasks: `rg.LabelQuestion` picks a whole-record class (initialized from `data.unique('label_text')`), while `rg.SpanQuestion` highlights spans inside a target `field='text'` (`['PERSON', 'ORG', 'LOC', 'EVENT']`).",
        "Create the empty container with `dataset = rg.Dataset(name='ag_news', settings=settings); dataset.create()`, then upload rows via `dataset.records.log(data, mapping={'label_text': 'label'})` to populate existing labels as pre-annotations."
      ],
      codeSnippet: `from datasets import load_dataset
import argilla as rg

data = load_dataset("SetFit/ag_news", split="train")

settings = rg.Settings(
    fields=[rg.TextField(name="text")],
    questions=[
        rg.LabelQuestion(
            name="label",
            title="Classify the text:",
            labels=data.unique("label_text"),
        ),
        rg.SpanQuestion(
            name="entities",
            title="Highlight all the entities in the text:",
            labels=["PERSON", "ORG", "LOC", "EVENT"],
            field="text",
        ),
    ],
)

dataset = rg.Dataset(name="ag_news", settings=settings)
dataset.create()
dataset.records.log(data, mapping={"label_text": "label"})`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 10.4 Annotate Your Dataset
  // =========================================================================
  {
    id: "llm-10-4-annotate",
    courseId: "llm-course",
    chapterNumber: 10,
    unitCode: "10.4",
    unitTitle: "Annotate Records & Team Alignment",
    hook: "Clear guidelines prevent two annotators from labeling the same span differently.",
    intuition: "Set task distribution rules, review pre-suggested labels, and highlight entity spans.",
    builder: "Configure minimum submitted responses; choose Submit, Save as draft, or Discard.",
    stage: {
      kind: "task-picker",
      prompt: "Tap an Argilla UI workflow control to see when to use it:",
      items: [
        { label: "Guidelines", output: "Document edge cases in Dataset Settings to align teams" },
        { label: "Min Responses", output: "1 for solo labeling; >1 (<= team size) for agreement" },
        { label: "Submit / Draft", output: "Submit finalizes record; Save as draft pauses without submitting" },
        { label: "Discard", output: "Exclude corrupt or out-of-scope records from training" },
      ],
    },
    reference: {
      hfTitle: "10.4 Annotate Your Dataset",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter10/4",
      cardlets: [
        "Write clear annotation guidelines and question descriptions in the Argilla UI Dataset Settings page before labeling so team members resolve edge cases consistently.",
        "Task distribution (`minimum submitted responses`): defaults to `1` (solo work—record becomes `completed` after 1 submission). Raise it (`<= total annotators`) when measuring inter-annotator agreement.",
        "On Hugging Face Spaces, teammates log in automatically via Hugging Face OAuth.",
        "Pre-annotations mapped via `records.log(..., mapping=...)` appear pre-filled for fast review/correction; spans without suggestions are highlighted manually.",
        "Three record actions: **Submit** (mark complete), **Save as draft** (save work-in-progress without submitting), and **Discard** (skip bad records)."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 10.5 Use Your Annotated Dataset
  // =========================================================================
  {
    id: "llm-10-5-export",
    courseId: "llm-course",
    chapterNumber: 10,
    unitCode: "10.5",
    unitTitle: "Filter & Export Annotated Datasets",
    hook: "Ship clean, completed annotations straight back to the Hugging Face Hub.",
    intuition: "Filter completed records for training, or export the full Argilla project with settings.",
    builder: "Use rg.Query(rg.Filter(...)), to_datasets().push_to_hub(), or dataset.to_hub().",
    stage: {
      kind: "compare-pair",
      leftTitle: "Filtered -> HF Dataset",
      leftSubtitle: "rg.Query(status=='completed') -> .to_datasets().push_to_hub()",
      rightTitle: "Full Argilla Export",
      rightSubtitle: "dataset.to_hub() saves pending rows + UI settings",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "10.5 Use Your Annotated Dataset",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter10/5",
      cardlets: [
        "Retrieve your dataset via `dataset = client.datasets(name='ag_news')` and iterate `dataset.records` directly in Python pipelines.",
        "Filter finished annotations using `rg.Query(filter=rg.Filter([('status', '==', 'completed')]))`—note that completed records meet the minimum submitted threshold and may still contain multiple responses (`submitted`, `draft`, or `discarded`).",
        "Option A (for training): convert filtered records to a 🤗 `Dataset` and upload via `filtered_records.to_datasets().push_to_hub('argilla/ag_news_annotated')`.",
        "Option B (for sharing/resuming annotation): push the entire Argilla dataset—including settings and pending records—via `dataset.to_hub(repo_id=...)` so collaborators can reload it in one line with `rg.Dataset.from_hub(...)`."
      ],
      codeSnippet: `import argilla as rg

client = rg.Argilla(api_url="...", api_key="...")
dataset = client.datasets(name="ag_news")

# 1. Filter completed records and export as standard HF Dataset
status_filter = rg.Query(filter=rg.Filter([("status", "==", "completed")]))
filtered_records = dataset.records(status_filter)
filtered_records.to_datasets().push_to_hub("argilla/ag_news_annotated")

# 2. Or export complete Argilla dataset (settings + pending records)
dataset.to_hub(repo_id="argilla/ag_news_annotated")

# Reload into another Argilla instance:
reloaded = rg.Dataset.from_hub(repo_id="argilla/ag_news_annotated")`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 10.7 End-of-Chapter Quiz (All 8 Official Questions)
  // =========================================================================
  {
    id: "llm-10-7-quiz",
    courseId: "llm-course",
    chapterNumber: 10,
    unitCode: "10.7",
    unitTitle: "Chapter 10 Official Quiz (8 Qs)",
    hook: "Test your dataset curation workflow with Argilla.",
    intuition: "Check Spaces vs Docker, private tokens, fields vs metadata, SpanQuestion, and Hub exports.",
    builder: "Complete all 8 official Chapter 10 Argilla quiz questions offline.",
    stage: {
      kind: "quiz-preview",
      question: "Which Argilla question type is best suited for a token classification (NER) task?",
      options: [
        { text: "A SpanQuestion", correct: true },
        { text: "A LabelQuestion", correct: false },
        { text: "A TextQuestion", correct: false },
      ],
      explanation: "SpanQuestion lets annotators highlight text spans inside a field and assign entity labels.",
    },
    reference: {
      hfTitle: "10.7 Chapter 10 Official Quiz (All 8 Questions)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter10/7",
      cardlets: [
        "10.6 Argilla Check! You can deploy Argilla, configure multi-task schemas, annotate with teams, and export curated datasets back to the Hub.",
        "All 8 official Hugging Face Chapter 10 quiz questions are included below."
      ],
      quizzes: [
        {
          id: "ch10-q1",
          question: "1. What can you use Argilla for? (Select all that apply)",
          options: [
            { text: "Turn unstructured data into structured data for NLP tasks", correct: true },
            { text: "Scrape a public website to build a dataset", correct: false },
            { text: "Improve the quality of an existing dataset", correct: true },
            { text: "Adapt an existing dataset to your own use case", correct: true },
            { text: "Train your model", correct: false },
            { text: "Generate synthetic datasets", correct: false },
          ],
          explanation: "Argilla structures data, improves quality via suggestion review, and adapts datasets with custom questions. (Use `distilabel` to generate synthetic data, then Argilla to curate it.)",
        },
        {
          id: "ch10-q2",
          question: "2. Argilla ONLY works in Hugging Face Spaces and with Hugging Face Datasets.",
          options: [
            { text: "True", correct: false },
            { text: "False", correct: true },
          ],
          explanation: "You can deploy Argilla locally using Docker and upload any data via the Python SDK.",
        },
        {
          id: "ch10-q3",
          question: "3. You need a Hugging Face token to connect the Python SDK to your Argilla server.",
          options: [
            { text: "True", correct: false },
            { text: "False", correct: true },
          ],
          explanation: "An HF token is only needed for private Argilla Spaces—not for public Spaces or local Docker instances.",
        },
        {
          id: "ch10-q4",
          question: "4. What are fields in Argilla? How many fields can you use?",
          options: [
            { text: "Fields show the data we are annotating, and all info must fit in one field", correct: false },
            { text: "Fields show the data we are annotating, and info can be spread across multiple fields", correct: true },
            { text: "Fields contain the metadata of the records; you can use as many as needed", correct: false },
          ],
          explanation: "You can use multiple fields of different types (text, chat, image); metadata is separate and used for filtering/sorting.",
        },
        {
          id: "ch10-q5",
          question: "5. What's the best type of question for a token classification task?",
          options: [
            { text: "A SpanQuestion", correct: true },
            { text: "A LabelQuestion", correct: false },
            { text: "A TextQuestion", correct: false },
            { text: "None of the above", correct: false },
          ],
          explanation: "`SpanQuestion` highlights sub-spans of text and applies entity labels.",
        },
        {
          id: "ch10-q6",
          question: "6. What is the purpose of the 'Save as draft' button?",
          options: [
            { text: "Submit your responses", correct: false },
            { text: "Save your responses without submitting them", correct: true },
            { text: "Discard a record", correct: false },
          ],
          explanation: "'Save as draft' stores partial annotations locally on the record so you can finish and submit later.",
        },
        {
          id: "ch10-q7",
          question: "7. Argilla does not offer suggested labels automatically; you need to provide that data yourself.",
          options: [
            { text: "True", correct: true },
            { text: "False", correct: false },
          ],
          explanation: "You must log suggestions/pre-annotations yourself via `records.log(..., mapping=...)` or record updates.",
        },
        {
          id: "ch10-q8",
          question: "8. Select all necessary steps to export an Argilla dataset in full to the Hub.",
          options: [
            { text: "Connect to your Argilla server: client = rg.Argilla(api_url='...', api_key='...')", correct: true },
            { text: "Import from Hub: dataset = rg.Dataset.from_hub(...)", correct: false },
            { text: "Load the dataset: dataset = client.datasets(name='my_dataset')", correct: true },
            { text: "Convert to Datasets first: dataset = dataset.to_datasets()", correct: false },
            { text: "Export via dataset.to_hub(repo_id='my_username/dataset_name')", correct: true },
          ],
          explanation: "`dataset.to_hub()` exports the full Argilla dataset (settings + records) directly without manual `to_datasets()` conversion.",
        },
      ],
    },
  },
];
