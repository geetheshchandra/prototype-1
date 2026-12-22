import type { LearningCard } from "../../../types/curriculum";

export const LLM_CHAPTER_09_CARDS: LearningCard[] = [
  // =========================================================================
  // 9.1 Introduction to Gradio
  // =========================================================================
  {
    id: "llm-9-1-intro",
    courseId: "llm-course",
    chapterNumber: 9,
    unitCode: "9.1",
    unitTitle: "Introduction to Gradio",
    hook: "Turn any Python ML model into a shareable web app in minutes.",
    intuition: "Demos let non-technical users test models, reproduce research, and spot edge-case bias.",
    builder: "Gradio wraps any Python function with web UI components, links, and Spaces hosting.",
    stage: {
      kind: "task-picker",
      prompt: "Tap a reason or real demo built with Gradio:",
      items: [
        { label: "Present & Share", output: "Non-technical teams test live models in browser" },
        { label: "Debug & Spot Bias", output: "Testers probe inputs to uncover failure modes & bias" },
        { label: "Sketch & Vision", output: "Sketch recognition & background removal web UIs" },
        { label: "NLP & Audio", output: "Extractive QA with probability scores & Whisper ASR" },
      ],
    },
    reference: {
      hfTitle: "9.1 Introduction to Gradio",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter9/1",
      cardlets: [
        "Why build ML demos? (1) Present models to non-technical teammates and customers, (2) Help researchers reproduce results, (3) Let QA testers and end users uncover failure points, (4) Allow diverse users to discover algorithmic bias.",
        "Gradio lets you build, customize, and share web-based GUIs for any ML model (PyTorch, TensorFlow, scikit-learn, or plain Python) entirely in Python.",
        "Showcased Gradio demos: real-time Sketch Recognition, Extractive Question Answering, and Image Background Removal hosted on Hugging Face Spaces."
      ],
      quizzes: [],
    },
  },

  // =========================================================================
  // 9.2 Building Your First Demo
  // =========================================================================
  {
    id: "llm-9-2-first-demo",
    courseId: "llm-course",
    chapterNumber: 9,
    unitCode: "9.2",
    unitTitle: "Building Your First Demo",
    hook: "Three lines of Python wrap GPT-2 in an interactive web app.",
    intuition: "Pass a prediction function, input component, and output component to gr.Interface.",
    builder: "Install gradio, pass fn/inputs/outputs, customize gr.Textbox(), and call .launch().",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Define fn(prompt)", detail: "Runs Python or HF pipeline('text-generation')" },
        { label: "2. Pick Components", detail: "gr.Textbox(label=..., placeholder=..., lines=2)" },
        { label: "3. gr.Interface()", detail: "Wires fn, inputs, outputs together" },
        { label: "4. .launch()", detail: "Embeds in Jupyter/Colab or localhost:7860" },
      ],
    },
    reference: {
      hfTitle: "9.2 Building Your First Demo",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter9/2",
      cardlets: [
        "Install with `pip install gradio`. Runs in Python IDEs, scripts (`http://localhost:7860`), Jupyter notebooks, and Google Colab (embedded inline).",
        "Core pattern: `gr.Interface(fn=greet, inputs='text', outputs='text').launch()`. Gradio infers labels from function parameter names automatically.",
        "Customize components by instantiating classes instead of strings—e.g., `gr.Textbox(label='Type your name here:', placeholder='John Doe', lines=2)`.",
        "Integrate 🤗 Transformers effortlessly by wrapping `pipeline('text-generation')` inside `predict(prompt)` and launching `gr.Interface(fn=predict, inputs='text', outputs='text')`."
      ],
      codeSnippet: `import gradio as gr
from transformers import pipeline

# 1. Hello World with customized Textbox
def greet(name):
    return "Hello " + name

textbox = gr.Textbox(label="Type your name here:", placeholder="John Doe", lines=2)
gr.Interface(fn=greet, inputs=textbox, outputs="text").launch()

# 2. Wrapping GPT-2 text-generation pipeline
model = pipeline("text-generation")
def predict(prompt):
    return model(prompt)[0]["generated_text"]

gr.Interface(fn=predict, inputs="text", outputs="text").launch()`,
      summaryOutput: "'My favorite programming language is' -> GPT-2 completion in browser",
      rawOutput: `>> My favorite programming language is Haskell. I really enjoyed the Haskell language, but it doesn't have all the features that can be applied to any other language.`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 9.3 Understanding the Interface Class
  // =========================================================================
  {
    id: "llm-9-3-interface-class",
    courseId: "llm-course",
    chapterNumber: 9,
    unitCode: "9.3",
    unitTitle: "Understanding the Interface Class",
    hook: "One Interface class handles audio mics, sliders, dropdowns, and ASR.",
    intuition: "Lists of input and output components map positionally to function arguments and returns.",
    builder: "Use gr.Audio(type='numpy'|'filepath'), multi-component lists, and launch(inline, inbrowser, share).",
    stage: {
      kind: "task-picker",
      prompt: "Tap a Gradio Interface feature to see how it maps to Python:",
      items: [
        { label: "Audio (NumPy)", output: "gr.Audio(source='microphone', type='numpy') -> (sr, data)" },
        { label: "Multi-Input List", output: "[Dropdown, Slider, Number] -> 3 fn args in exact order" },
        { label: "launch() Flags", output: "inline (notebook), inbrowser (auto tab), share (public URL)" },
        { label: "ASR Transcription", output: "gr.Audio(type='filepath') -> pipeline('automatic-speech-recognition')" },
      ],
    },
    reference: {
      hfTitle: "9.3 Understanding the Interface Class",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter9/3",
      cardlets: [
        "`gr.Interface(fn, inputs, outputs)` wires any prediction function to pre-built components (`'text'`, `'image'`, `'audio'`, `'label'`, `'mic'`, or instantiated classes like `gr.Textbox(lines=7)`).",
        "Audio reversal demo: `gr.Audio(source='microphone', type='numpy', label='Speak here...')` passes `(sample_rate, numpy_array)`; returning `(sr, np.flipud(data))` to `'audio'` plays reversed speech.",
        "Multiple inputs/outputs: pass lists `[gr.Dropdown(notes, type='index'), gr.Slider(4, 6, step=1), gr.Number(value=1)]`—each component aligns 1-to-1 in order with `generate_tone(note, octave, duration)` parameters and returned values.",
        "`launch()` options: `inline` (embed in notebooks), `inbrowser` (open browser tab automatically), `share` (create public proxy URL).",
        "Speech recognition demo: `gr.Audio(type='filepath')` feeds audio files or mic recordings into `pipeline('automatic-speech-recognition')`."
      ],
      codeSnippet: `import numpy as np
import gradio as gr
from transformers import pipeline

# Multi-input audio synthesizer
notes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
def generate_tone(note, octave, duration):
    sr = 48000
    freq = 440 * 2 ** ((12 * (octave - 4) + (note - 9)) / 12)
    audio = np.linspace(0, int(duration), int(duration) * sr)
    return (sr, (20000 * np.sin(audio * 2 * np.pi * freq)).astype(np.int16))

gr.Interface(
    generate_tone,
    [gr.Dropdown(notes, type="index"), gr.Slider(4, 6, step=1), gr.Number(value=1, label="Duration in seconds")],
    "audio",
).launch()

# ASR Transcription demo
asr = pipeline("automatic-speech-recognition")
gr.Interface(fn=lambda audio: asr(audio)["text"], inputs=gr.Audio(type="filepath"), outputs="text").launch()`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 9.4 Sharing Demos with Others
  // =========================================================================
  {
    id: "llm-9-4-sharing-demos",
    courseId: "llm-course",
    chapterNumber: 9,
    unitCode: "9.4",
    unitTitle: "Polishing & Sharing (Links & Spaces)",
    hook: "Share a 72-hour tunnel link—or host forever on Hugging Face Spaces.",
    intuition: "Polish with title, examples, and live=True; deploy permanently via Spaces app.py.",
    builder: "Use launch(share=True) for temporary proxy links or push app.py to Spaces.",
    stage: {
      kind: "compare-pair",
      leftTitle: "launch(share=True) Proxy",
      leftSubtitle: "72-hour XXXXX.gradio.app link · runs on your machine",
      rightTitle: "Hugging Face Spaces",
      rightSubtitle: "Permanent free cloud hosting · Git repo + app.py",
      defaultSide: "right",
    },
    reference: {
      hfTitle: "9.4 Sharing Demos with Others & Hugging Face Spaces",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter9/4",
      cardlets: [
        "Polish `gr.Interface` with `title`, `description` (text/Markdown/HTML), `article` (footer explanation), `theme` (`'default'`, `'huggingface'`, `'grass'`, `'peach'`, `'dark-peach'`), `examples` (nested list `[[sample1], [sample2]]`), and `live=True` (reruns automatically on every input change without a Submit button).",
        "Temporary sharing: `demo.launch(share=True)` creates a public `XXXXX.gradio.app` proxy link active for up to **72 hours** (automatic in Google Colab). Processing still runs on your local machine—never expose sensitive functions or files.",
        "Permanent hosting: **Hugging Face Spaces** hosts public or private Gradio repos for free—just place your Gradio script in `app.py` (and dependencies in `requirements.txt`).",
        "Sketch Recognition demo combines a PyTorch CNN (`nn.Sequential`), `inputs='sketchpad'`, `outputs='label'`, `theme='huggingface'`, and `live=True` for real-time Pictionary predictions."
      ],
      codeSnippet: `interface = gr.Interface(
    predict,
    inputs="sketchpad",
    outputs="label",
    theme="huggingface",
    title="Sketch Recognition",
    description="Draw a common object like a shovel or a laptop, and the algorithm will guess in real time!",
    article="<p style='text-align: center'>Sketch Recognition | Demo Model</p>",
    examples=[["What are you doing?"]],  # for text demos
    live=True,  # instant updates without Submit button
)
interface.launch(share=True)  # 72-hour public link; use HF Spaces app.py for permanent hosting`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 9.5 Integrations with the Hugging Face Hub
  // =========================================================================
  {
    id: "llm-9-5-hub-integrations",
    courseId: "llm-course",
    chapterNumber: 9,
    unitCode: "9.5",
    unitTitle: "Hub & Spaces One-Line Integrations",
    hook: "Demo a 6B-parameter model without downloading weights into RAM.",
    intuition: "gr.Interface.load() connects directly to Hugging Face Inference API or existing Spaces.",
    builder: "Load Hub models ('huggingface/...' or 'model/...') and remix Spaces ('spaces/...').",
    stage: {
      kind: "compare-pair",
      leftTitle: "Load Hub Model (Inference API)",
      leftSubtitle: "gr.Interface.load('huggingface/EleutherAI/gpt-j-6B')",
      rightTitle: "Load & Remix Space",
      rightSubtitle: "gr.Interface.load('spaces/abidlabs/remove-bg', inputs='webcam')",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "9.5 Integrations with the Hugging Face Hub",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter9/5",
      cardlets: [
        "Load any Hub model in one line with `gr.Interface.load('huggingface/owner/model')` (or `'model/owner/model'`). It calls Hugging Face's Inference API remotely—ideal for giant models like `EleutherAI/gpt-j-6B` or `T0pp` that don't fit in local RAM.",
        "Load and recreate any existing Space locally using `gr.Interface.load('spaces/owner/space-name')`.",
        "Customize loaded Hub models or Spaces by overriding keyword arguments such as `inputs='webcam'`, `title=...`, `description=...`, or `article=...`."
      ],
      codeSnippet: `import gradio as gr

# 1. Load a 6B model via HF Inference API (no local GPU/RAM needed)
gr.Interface.load(
    "huggingface/EleutherAI/gpt-j-6B",
    inputs=gr.Textbox(lines=5, label="Input Text"),
    title="GPT-J-6B",
).launch()

# 2. Load and customize an existing Hugging Face Space
gr.Interface.load(
    "spaces/abidlabs/remove-bg",
    inputs="webcam",
    title="Remove your webcam background!",
).launch()`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 9.6 Advanced Interface Features
  // =========================================================================
  {
    id: "llm-9-6-advanced-interface",
    courseId: "llm-course",
    chapterNumber: 9,
    unitCode: "9.6",
    unitTitle: "Session State & Model Interpretation",
    hook: "Turn stateless predictions into chatbots and explainable AI.",
    intuition: "Session state remembers chat history per page load; interpretation highlights influential inputs.",
    builder: "Pass 'state' in fn/inputs/outputs for memory; set interpretation='default' or 'shap'.",
    stage: {
      kind: "compare-pair",
      leftTitle: "Session State (Chatbot Memory)",
      leftSubtitle: "fn(msg, history) -> return history, history + ['text', 'state']",
      rightTitle: "Interpretation (Explainability)",
      rightSubtitle: "interpretation='default' or 'shap' reveals key pixels/tokens",
      defaultSide: "left",
    },
    reference: {
      hfTitle: "9.6 Advanced Interface Features (State & Interpretation)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter9/6",
      cardlets: [
        "Session state persists data across multiple submits within a single user's page load (not shared across different users). Three required steps: (1) add a `history` state parameter to `fn`, (2) return updated state as an extra return value, (3) include `'state'` in both `inputs` and `outputs`.",
        "Chatbot interfaces use `['text', 'state']` inputs, `['chatbot', 'state']` outputs, and optional flags like `allow_screenshot=False, allow_flagging='never'`.",
        "Transparency via `interpretation='default'` adds an **Interpret** button under outputs to highlight which input regions drove the prediction (e.g., MobileNetV2 image classification).",
        "You can also set `interpretation='shap'` (Shapley values, configurable via `num_shap`) or supply a custom interpretation function."
      ],
      codeSnippet: `import random, gradio as gr

# 1. Persistent session state for a Chatbot
def chat(message, history):
    history = history or []
    response = random.choice(["Great", "Good", "Okay"]) if message.startswith("How") else "I don't know"
    history.append((message, response))
    return history, history

gr.Interface(chat, ["text", "state"], ["chatbot", "state"], allow_flagging="never").launch()

# 2. Built-in model interpretation
gr.Interface(
    fn=classify_image,
    inputs=gr.Image(shape=(224, 224)),
    outputs=gr.Label(num_top_classes=3),
    interpretation="default",  # or "shap"
).launch()`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 9.7 Introduction to Gradio Blocks
  // =========================================================================
  {
    id: "llm-9-7-blocks",
    courseId: "llm-course",
    chapterNumber: 9,
    unitCode: "9.7",
    unitTitle: "Gradio Blocks (Layouts & Multi-Step Flows)",
    hook: "Outgrow Interface? Blocks gives you full layout and event-graph control.",
    intuition: "Compose rows, columns, tabs, and chained model triggers inside one Python context.",
    builder: "Use gr.Blocks(), Row/Column/Tabs, .click()/.change() events, and .update() props.",
    stage: {
      kind: "pipeline-flow",
      steps: [
        { label: "1. Layout Containers", detail: "gr.Row() · gr.Column() · gr.Tabs()/TabItem()" },
        { label: "2. Event Triggers", detail: "btn.click(fn, inputs, outputs) / .change()" },
        { label: "3. Multi-Step Chain", detail: "Audio -> ASR Textbox -> Sentiment Label" },
        { label: "4. Dynamic Props", detail: "return gr.Textbox.update(visible=True, lines=8)" },
      ],
    },
    reference: {
      hfTitle: "9.7 Introduction to Gradio Blocks",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter9/7",
      cardlets: [
        "`gr.Interface` is a high-level API for single input->output demos; `gr.Blocks()` is a low-level API giving full control over layout, tabs, multi-step pipelines, and component property updates.",
        "Components instantiate inside `with gr.Blocks() as demo:` in render order. Default layout is vertical (`Column`); nest `with gr.Row():`, `with gr.Column():`, and `with gr.Tabs():` / `with gr.TabItem('Name'):` for flexbox rows and multi-tab apps.",
        "Blocks automatically infers `interactive=True` for components passed as event `inputs` and `interactive=False` for output-only components (override with `interactive=True`).",
        "Attach events via `textbox.change(...)`, `textbox.submit(...)`, or `btn.click(fn, inputs, outputs)`. You can reuse the same component as both `input` and `output` (e.g., iterative GPT-J completion), or chain multi-step models (Audio -> ASR -> Sentiment).",
        "Update component visibility or properties dynamically by returning `gr.Textbox.update(lines=8, visible=True)` from an event callback.",
        "Blocks apps support `demo.launch(share=True)` and permanent Hugging Face Spaces hosting identically to `Interface`."
      ],
      codeSnippet: `import gradio as gr
from transformers import pipeline

asr = pipeline("automatic-speech-recognition", "facebook/wav2vec2-base-960h")
classifier = pipeline("text-classification")

with gr.Blocks() as demo:
    gr.Markdown("Multi-step Speech -> Sentiment Pipeline")
    with gr.Tabs():
        with gr.TabItem("Audio Pipeline"):
            with gr.Row():
                audio_file = gr.Audio(type="filepath")
                text = gr.Textbox(interactive=True)
                label = gr.Label()
            b1 = gr.Button("Recognize Speech")
            b2 = gr.Button("Classify Sentiment")
            b1.click(lambda s: asr(s)["text"], inputs=audio_file, outputs=text)
            b2.click(lambda t: classifier(t)[0]["label"], inputs=text, outputs=label)
        with gr.TabItem("Dynamic Visibility"):
            radio = gr.Radio(["short", "long", "none"], label="Essay length?")
            essay = gr.Textbox(lines=2, interactive=True)
            radio.change(
                lambda c: gr.Textbox.update(lines=2 if c == "short" else 8, visible=(c != "none")),
                inputs=radio, outputs=essay,
            )
demo.launch()`,
      quizzes: [],
    },
  },

  // =========================================================================
  // 9.9 End-of-Chapter Quiz (All 10 Official Questions)
  // =========================================================================
  {
    id: "llm-9-9-quiz",
    courseId: "llm-course",
    chapterNumber: 9,
    unitCode: "9.9",
    unitTitle: "Chapter 9 Official Quiz (10 Qs)",
    hook: "Verify your Gradio Interface, Hub loading, state, and Blocks mastery.",
    intuition: "Gradio works with any ML framework and modality via Interface or flexible Blocks.",
    builder: "Complete all 10 official Chapter 9 Gradio quiz questions offline.",
    stage: {
      kind: "quiz-preview",
      question: "Which prefix is NOT valid in gr.Interface.load()?",
      options: [
        { text: "gr.Interface.load('demos/{user}/{model_name}')", correct: true },
        { text: "gr.Interface.load('huggingface/{user}/{model_name}')", correct: false },
        { text: "gr.Interface.load('spaces/{user}/{model_name}')", correct: false },
      ],
      explanation: "Valid prefixes are 'huggingface/', 'model/', and 'spaces/'—there is no 'demos/' prefix.",
    },
    reference: {
      hfTitle: "9.9 Chapter 9 Official Quiz (All 10 Questions)",
      hfUrl: "https://huggingface.co/learn/llm-course/chapter9/9",
      cardlets: [
        "9.8 Gradio Check! You can now wrap any model in `gr.Interface`, add session state and interpretation, build multi-step apps with `gr.Blocks`, and deploy to Spaces.",
        "All 10 official Hugging Face Chapter 9 quiz questions are included below."
      ],
      quizzes: [
        {
          id: "ch9-q1",
          question: "1. What can you use Gradio to do? (Select all that apply)",
          options: [
            { text: "Create a demo for your machine learning model", correct: true },
            { text: "Share your machine learning model with others", correct: true },
            { text: "Debug your model", correct: true },
            { text: "Train your model", correct: false },
          ],
          explanation: "Gradio creates demos, shares public links (`share=True`), and helps debug inference on real inputs—it runs after training.",
        },
        {
          id: "ch9-q2",
          question: "2. Gradio ONLY works with PyTorch models.",
          options: [
            { text: "True", correct: false },
            { text: "False", correct: true },
          ],
          explanation: "Gradio is completely model-agnostic (PyTorch, TensorFlow, JAX, scikit-learn, or any Python function).",
        },
        {
          id: "ch9-q3",
          question: "3. Where can you launch a Gradio demo from? (Select all that apply)",
          options: [
            { text: "Standard Python IDEs", correct: true },
            { text: "Google Colab notebooks", correct: true },
            { text: "Jupyter notebooks", correct: true },
          ],
          explanation: "Gradio works in standard Python scripts/IDEs as well as inline inside Jupyter and Google Colab.",
        },
        {
          id: "ch9-q4",
          question: "4. Gradio is designed primarily for NLP models.",
          options: [
            { text: "True", correct: false },
            { text: "False", correct: true },
          ],
          explanation: "Gradio supports text, images, sketches, audio, video, tabular data, and plots.",
        },
        {
          id: "ch9-q5",
          question: "5. Which of the following features are supported by Gradio? (Select all that apply)",
          options: [
            { text: "Multiple inputs and outputs", correct: true },
            { text: "State for data persistence", correct: true },
            { text: "Username and password authentication", correct: true },
            { text: "Automatic analytics for who uses your gradio demo", correct: false },
            { text: "Loading a model from Hugging Face's model hub or Spaces", correct: true },
          ],
          explanation: "Gradio supports multi-I/O lists, session state, `auth=` tuples in `launch()`, and `gr.Interface.load()`, but not built-in user analytics.",
        },
        {
          id: "ch9-q6",
          question: "6. Which of the following are valid ways of loading a Hugging Face model from Hub or Spaces? (Select all that apply)",
          options: [
            { text: "gr.Interface.load('huggingface/{user}/{model_name}')", correct: true },
            { text: "gr.Interface.load('model/{user}/{model_name}')", correct: true },
            { text: "gr.Interface.load('demos/{user}/{model_name}')", correct: false },
            { text: "gr.Interface.load('spaces/{user}/{model_name}')", correct: true },
          ],
          explanation: "'huggingface/', 'model/', and 'spaces/' are valid prefixes; 'demos/' is invalid.",
        },
        {
          id: "ch9-q7",
          question: "7. Select all the steps necessary for adding state to your Gradio interface.",
          options: [
            { text: "Pass an extra parameter into your prediction function representing the state", correct: true },
            { text: "Return the updated value of the state as an extra return value", correct: true },
            { text: "Add the 'state' input and 'state' output components when creating your Interface", correct: true },
          ],
          explanation: "All three steps wire session state through your prediction function.",
        },
        {
          id: "ch9-q8",
          question: "8. Which of the following are components included in the Gradio library? (Select all that apply)",
          options: [
            { text: "Textbox", correct: true },
            { text: "Graph", correct: false },
            { text: "Image", correct: true },
            { text: "Audio", correct: true },
          ],
          explanation: "Textbox, Image, and Audio are built-in components (there is no Graph component).",
        },
        {
          id: "ch9-q9",
          question: "9. What does Gradio Blocks allow you to do? (Select all that apply)",
          options: [
            { text: "Combine multiple demos into one web app (Tabs)", correct: true },
            { text: "Assign event triggers such as click/change to Blocks components", correct: true },
            { text: "Automatically determine which component should be interactive vs static", correct: true },
            { text: "Create multi-step demos reusing one component's output as another's input", correct: true },
          ],
          explanation: "Blocks unlocks custom layouts, tabs, event triggers, automatic interactivity inference, and multi-step chains.",
        },
        {
          id: "ch9-q10",
          question: "10. You can share a public link to a Blocks demo and host a Blocks demo on Hugging Face Spaces.",
          options: [
            { text: "True", correct: true },
            { text: "False", correct: false },
          ],
          explanation: "Blocks shares the exact same `launch(share=True)` and Hugging Face Spaces deployment capabilities as `Interface`.",
        },
      ],
    },
  },
];
