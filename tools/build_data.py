from __future__ import annotations

import json
import os
import re
from collections import OrderedDict
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
DOWNLOADS = Path(r"C:\Users\jared\Downloads")
SOURCE_DATA = Path(os.environ["TEMP"]) / "nlp-source-data.json"
QUIZ_PASTE = Path(r"C:\Users\jared\.codex\attachments\778b2551-3157-4644-a547-371bdb591d96\pasted-text.txt")


def normalize_space(text: str | None) -> str:
    return re.sub(r"\s+", " ", (text or "").replace("\u00a0", " ")).strip()


def clean_note_text(text: str) -> str:
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    text = text.replace("\u00a0", " ").replace("\x0b", " ")
    text = re.sub(r"<!--\s*Slide number:\s*\d+\s*-->", "", text, flags=re.I)
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", "[image omitted from source notes]", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def normalize_question(item: dict, prefix: str, index: int) -> dict:
    answer = normalize_space(item["ans"])
    wrong = [normalize_space(option) for option in item["opts"] if normalize_space(option) != answer]
    return {
        "id": f"{prefix}-{index}",
        "source": item.get("source", "NLP Reviewer"),
        "set": prefix,
        "tag": item.get("source", "NLP"),
        "prompt": normalize_space(item["text"]),
        "answer": answer,
        "wrong": wrong,
        "explanation": normalize_space(item.get("why", "")),
    }


def make_question(index: int, prompt: str, answer: str, wrong: list[str], explanation: str, tag: str) -> dict:
    return {
        "id": f"final-topic-{index}",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": tag,
        "prompt": prompt,
        "answer": answer,
        "wrong": wrong,
        "explanation": explanation,
    }


def build_final_questions() -> list[dict]:
    raw = [
        (
            "What is a Hidden Markov Model in NLP?",
            "A statistical sequence model with hidden states that generate observable words",
            ["A dictionary of word roots", "A rule for removing punctuation", "A vector-only sentiment score"],
            "HMMs model hidden label sequences behind observed words.",
            "HMM",
        ),
        (
            "In an HMM for POS tagging, what are the hidden states?",
            "The labels or tags such as NOUN, VERB, or named-entity labels",
            ["The raw words in the sentence", "The punctuation marks only", "The final accuracy score"],
            "The states are hidden labels; the words are observations.",
            "HMM",
        ),
        (
            "In an HMM, what are observations?",
            "The actual words or tokens that the model sees",
            ["The hidden tag sequence", "The final model report", "The training/test split ratio"],
            "Observations are the visible sequence, such as words in a sentence.",
            "HMM",
        ),
        (
            "What does a transition probability describe in an HMM?",
            "The likelihood of moving from one hidden state to another",
            ["The likelihood of deleting a stop word", "The vector size of an embedding", "The sentiment label of a review"],
            "Transitions model state-to-state movement.",
            "HMM",
        ),
        (
            "What does an emission probability describe in an HMM?",
            "The likelihood that a hidden state emits a particular observed word",
            ["The chance a model uses a GPU", "The number of documents in a corpus", "The ratio of train to test data"],
            "Emissions connect hidden states to visible words.",
            "HMM",
        ),
        (
            "Which algorithm is commonly used to decode the most probable state sequence in an HMM?",
            "Viterbi algorithm",
            ["K-means clustering", "Laplace smoothing", "Byte-pair encoding"],
            "Viterbi finds the most likely hidden-state path for an observation sequence.",
            "HMM",
        ),
        (
            "Why are HMMs useful for POS tagging and NER?",
            "They model language as a sequence where each label depends on context",
            ["They remove the need for labeled data in every case", "They store only one-hot word IDs", "They translate text automatically"],
            "POS tagging and NER are sequence-labeling tasks.",
            "HMM",
        ),
        (
            "What are word embeddings?",
            "Dense vector representations that capture word meaning and similarity",
            ["Lists of punctuation marks", "Only alphabetical sorting rules", "Manual grammar trees for sentences"],
            "Embeddings represent words in a continuous vector space.",
            "Word Embeddings",
        ),
        (
            "Why are embeddings more useful than simple one-hot vectors?",
            "They preserve semantic relationships between words",
            ["They always require no training data", "They remove grammar from text", "They make every word equally unrelated"],
            "Embeddings can place similar words close together in vector space.",
            "Word Embeddings",
        ),
        (
            "What does CBOW do in Word2Vec?",
            "Predicts a target word from surrounding context words",
            ["Predicts context words from one target word", "Counts punctuation frequency only", "Chooses sentiment labels manually"],
            "CBOW stands for Continuous Bag of Words and uses context to predict the center word.",
            "Word2Vec",
        ),
        (
            "What does Skip-gram do in Word2Vec?",
            "Predicts surrounding context words from a target word",
            ["Predicts a target word from all context words", "Deletes all rare words", "Builds only parse trees"],
            "Skip-gram reverses CBOW's direction.",
            "Word2Vec",
        ),
        (
            "What is GloVe based on?",
            "Global word co-occurrence statistics",
            ["Only hand-written grammar rules", "Only local spelling edits", "Only punctuation removal"],
            "GloVe learns vectors from global co-occurrence patterns.",
            "GloVe",
        ),
        (
            "In word embeddings, what does context mean?",
            "The surrounding words or sentence where a word appears",
            ["The file extension of a dataset", "The color of a chart", "The number of CPU cores"],
            "Context helps determine a word's meaning.",
            "Word Embeddings",
        ),
        (
            "What does sentiment analysis identify?",
            "Opinion polarity or emotion in text",
            ["Only the POS tag of each word", "Only the hidden Markov states", "Only named locations"],
            "Sentiment analysis classifies attitudes such as positive, negative, or neutral.",
            "Sentiment Analysis",
        ),
        (
            "What is opinion mining closely related to?",
            "Extracting subjective opinions from text",
            ["Converting vectors back to images", "Removing all syntax", "Sorting tokens alphabetically"],
            "Opinion mining focuses on opinions, attitudes, and subjective content.",
            "Sentiment Analysis",
        ),
        (
            "What is the first step in a typical sentiment-analysis methodology?",
            "Data gathering",
            ["Model deployment", "Result interpretation", "Final report formatting"],
            "You first collect the text data to analyze.",
            "Sentiment Workflow",
        ),
        (
            "What does data aggregation do in a sentiment-analysis project?",
            "Combines collected data from relevant sources",
            ["Assigns POS tags to a single word", "Chooses the Viterbi path", "Creates only word embeddings"],
            "Aggregation gathers and combines the available data.",
            "Sentiment Workflow",
        ),
        (
            "What is data preprocessing for sentiment analysis?",
            "Cleaning and preparing raw text for modeling",
            ["Writing the final reflection only", "Choosing hidden states only", "Publishing a web page"],
            "Preprocessing may include cleaning, normalization, tokenization, and noise removal.",
            "Sentiment Workflow",
        ),
        (
            "What is sentiment labeling?",
            "Assigning sentiment classes such as positive, negative, or neutral",
            ["Turning words into hidden states only", "Deleting every adjective", "Ranking algorithms by Big-O"],
            "Labels are needed for supervised sentiment models.",
            "Sentiment Workflow",
        ),
        (
            "What does feature extraction or vectorization do?",
            "Transforms text into numerical features a model can use",
            ["Translates every sentence into French", "Marks only line breaks", "Removes the need for evaluation"],
            "Machine learning models need numerical representations of text.",
            "Feature Extraction",
        ),
        (
            "Why split a dataset into training and testing data?",
            "To train on one portion and evaluate on unseen examples",
            ["To make every review positive", "To remove all named entities", "To avoid model evaluation"],
            "A test set checks whether the model generalizes.",
            "Model Evaluation",
        ),
        (
            "What happens during model training?",
            "The model learns patterns from labeled data",
            ["The model deletes all observations", "The dataset is hidden from the algorithm forever", "Only a report is formatted"],
            "Training fits model parameters to data.",
            "Model Training",
        ),
        (
            "What happens during model testing and evaluation?",
            "Performance is measured on held-out or unseen data",
            ["Every hidden state is manually typed", "Only the title slide is checked", "The text is converted to audio only"],
            "Evaluation checks model quality using metrics and examples the model did not train on.",
            "Model Evaluation",
        ),
        (
            "Which deliverable usually stores labeled and cleaned sentiment data?",
            "A CSV dataset",
            ["A router table", "A cache-coherency log", "A syntax-only tree image"],
            "The methodology notes list a labeled and cleaned dataset as a CSV deliverable.",
            "Sentiment Workflow",
        ),
        (
            "What is the purpose of a model evaluation report?",
            "To document model performance, testing results, and interpretation",
            ["To hide model errors", "To replace the dataset", "To avoid preprocessing"],
            "Evaluation reports explain how well the sentiment model performed.",
            "Model Evaluation",
        ),
        (
            "Which metric measures the proportion of all predictions that were correct?",
            "Accuracy",
            ["Emission probability", "Context window", "Stop-word rate"],
            "Accuracy is correct predictions divided by total predictions.",
            "Model Evaluation",
        ),
        (
            "Which metric is especially useful when false positives matter?",
            "Precision",
            ["Transition probability", "CBOW", "Discourse"],
            "Precision asks how many predicted positives were actually positive.",
            "Model Evaluation",
        ),
        (
            "Which metric is especially useful when false negatives matter?",
            "Recall",
            ["GloVe", "Syntax", "Tokenization"],
            "Recall asks how many actual positives were found.",
            "Model Evaluation",
        ),
        (
            "What does F1 score balance?",
            "Precision and recall",
            ["Transition and emission probabilities", "Syntax and punctuation", "CBOW and dataset splitting only"],
            "F1 is the harmonic mean of precision and recall.",
            "Model Evaluation",
        ),
        (
            "What is result interpretation and reflection for?",
            "Explaining what the model results mean and what can be improved",
            ["Skipping all testing", "Replacing NLP tools with hardware", "Manually assigning every hidden state"],
            "The final workflow step turns metrics into insight and improvement plans.",
            "Sentiment Workflow",
        ),
    ]
    return [make_question(index, *item) for index, item in enumerate(raw, 1)]


def build_study_sections(source: dict) -> list[dict]:
    sections = [
        {
            "id": "fundamentals",
            "group": "Prelim Foundations",
            "title": "Fundamental Definitions",
            "summary": "Core NLP vocabulary from the prelim reviewer.",
            "points": [f"{term}: {definition}" for term, definition in source["fundamentals"]],
        },
        {
            "id": "linguistic-levels",
            "group": "Prelim Foundations",
            "title": "Linguistic Knowledge Levels",
            "summary": "The machine needs language knowledge from sound up to discourse.",
            "points": [f"{term}: {definition}" for term, definition in source["levels"]],
        },
        {
            "id": "tasks-workflow",
            "group": "NLP Tasks",
            "title": "Task Categories and Workflow",
            "summary": "NLP work usually moves from cleaning to analysis to higher-level applications.",
            "points": [f"{name}: {desc}" for name, desc, _items in source["taskGroups"]] + ["Workflow: " + " -> ".join(source["workflow"])],
        },
        {
            "id": "tools",
            "group": "Tools",
            "title": "NLP Tools",
            "summary": "Remember each Python library by its strongest use case.",
            "points": [f"{row[0]}: {row[1]} | {row[2]} | {row[3]}" for row in source["toolRows"]],
        },
        {
            "id": "pos-morphology",
            "group": "POS and Morphology",
            "title": "POS Tagging and Morphological Analysis",
            "summary": "POS tagging labels grammar roles; morphology studies meaningful word parts.",
            "points": [f"{card[0]}: {card[1]}" for card in source["posCards"]] + [f"{row[0]}: {row[1]}" for row in source["posRows"]],
        },
        {
            "id": "language-models",
            "group": "Language Models",
            "title": "N-grams, LLMs, and Smoothing",
            "summary": "Language models estimate sequence likelihood; smoothing handles unseen events.",
            "points": [f"{card[0]}: {card[1]}" for card in source["modelCards"]] + [f"{card[0]}: {card[1]}" for card in source["smoothingCards"]],
        },
        {
            "id": "hmm",
            "group": "Final Topics",
            "title": "Hidden Markov Models",
            "summary": "HMMs model hidden label sequences behind observed words and are useful for POS tagging and NER.",
            "points": [
                "States are hidden labels such as POS tags or entity labels.",
                "Observations are the actual words or tokens.",
                "Transition probabilities describe state-to-state movement.",
                "Emission probabilities describe how likely a state emits a word.",
                "The Viterbi algorithm decodes the most probable hidden-state sequence.",
            ],
        },
        {
            "id": "embeddings",
            "group": "Final Topics",
            "title": "Word Embeddings",
            "summary": "Embeddings represent words as dense vectors that capture similarity and semantic relationships.",
            "points": [
                "Word2Vec has CBOW and Skip-gram architectures.",
                "CBOW predicts a word from surrounding context.",
                "Skip-gram predicts surrounding context from a word.",
                "GloVe learns from global word co-occurrence statistics.",
                "Embeddings improve on one-hot vectors by preserving relationships between words.",
            ],
        },
        {
            "id": "sentiment",
            "group": "Final Topics",
            "title": "Sentiment Analysis Methodology",
            "summary": "Sentiment analysis classifies opinion polarity or emotion in text.",
            "points": [
                "Workflow: data gathering, aggregation, preprocessing, labeling, feature extraction, splitting, model development, training, testing, and interpretation.",
                "Feature extraction turns text into numeric vectors.",
                "Training learns patterns from labeled data.",
                "Testing evaluates the model on held-out examples.",
                "Reports should include metrics, interpretation, and reflection on improvements.",
            ],
        },
    ]
    return sections


def build_source_notes() -> list[dict]:
    source_notes: list[dict] = []
    combined_text = clean_note_text((DOWNLOADS / "combinedNLP.md").read_text(encoding="utf-8", errors="replace"))
    headings = list(re.finditer(r"(?m)^#\s+(.+\.(?:pptx|pdf|docx))\s*$", combined_text))
    for index, heading in enumerate(headings):
        start = heading.end()
        end = headings[index + 1].start() if index + 1 < len(headings) else len(combined_text)
        body = clean_note_text(combined_text[start:end])
        if body:
            source_notes.append({"id": f"combined-{index + 1}", "source": "combinedNLP.md", "title": normalize_space(heading.group(1)), "body": body})

    if QUIZ_PASTE.exists():
        source_notes.append({
            "id": "quiz-paste",
            "source": "pasted-text.txt",
            "title": "Uploaded Quiz 1 Result Export",
            "body": clean_note_text(QUIZ_PASTE.read_text(encoding="utf-8", errors="replace")),
        })
    return source_notes


def build_glossary(source: dict) -> list[dict]:
    terms: OrderedDict[str, dict] = OrderedDict()

    def add(term: str, definition: str, tags: list[str] | str) -> None:
        key = normalize_space(term).lower()
        tag_list = tags if isinstance(tags, list) else [tags]
        tag_list = [normalize_space(tag) for tag in tag_list if normalize_space(tag)]
        if key in terms:
            terms[key]["tags"] = sorted(set(terms[key]["tags"] + tag_list))
        else:
            terms[key] = {"term": normalize_space(term), "definition": normalize_space(definition), "tags": tag_list}

    for term, definition, tags in source["glossary"]:
        add(term, definition, tags)

    for term, definition, tags in [
        ("Hidden Markov Model", "A statistical model for sequences with hidden states and observable outputs.", ["final", "hmm"]),
        ("Hidden State", "An unobserved label in an HMM, such as a POS tag or entity label.", ["final", "hmm"]),
        ("Observation", "The visible input in an HMM, usually the word or token sequence.", ["final", "hmm"]),
        ("Transition Probability", "The probability of moving from one hidden state to another.", ["final", "hmm"]),
        ("Emission Probability", "The probability that a hidden state emits a specific observation.", ["final", "hmm"]),
        ("Viterbi Algorithm", "A dynamic-programming algorithm for finding the most probable hidden-state path.", ["final", "hmm"]),
        ("Word Embedding", "A dense vector representation of a word that captures semantic similarity.", ["final", "embeddings"]),
        ("Word2Vec", "A neural embedding method with CBOW and Skip-gram architectures.", ["final", "embeddings"]),
        ("CBOW", "Continuous Bag of Words; predicts a target word from context words.", ["final", "embeddings"]),
        ("Skip-gram", "A Word2Vec architecture that predicts context words from a target word.", ["final", "embeddings"]),
        ("GloVe", "Global Vectors; an embedding method based on word co-occurrence statistics.", ["final", "embeddings"]),
        ("Sentiment Analysis", "The NLP task of identifying opinion polarity or emotion in text.", ["final", "sentiment"]),
        ("Opinion Mining", "Extracting subjective opinions, attitudes, or evaluations from text.", ["final", "sentiment"]),
        ("Feature Extraction", "Turning text into numerical features for machine learning.", ["final", "sentiment"]),
        ("Dataset Splitting", "Dividing data into training and testing sets for model evaluation.", ["final", "sentiment"]),
        ("Accuracy", "The proportion of total predictions that are correct.", ["final", "evaluation"]),
        ("Precision", "The proportion of predicted positives that are actually positive.", ["final", "evaluation"]),
        ("Recall", "The proportion of actual positives that the model successfully finds.", ["final", "evaluation"]),
        ("F1 Score", "A metric that balances precision and recall.", ["final", "evaluation"]),
    ]:
        add(term, definition, tags)
    return list(terms.values())


def main() -> None:
    source = json.loads(SOURCE_DATA.read_text(encoding="utf-8"))
    quiz1 = [normalize_question(item, "quiz1", index) for index, item in enumerate(source["quiz1"], 1)]
    full_review = [normalize_question(item, "full-review", index) for index, item in enumerate(source["fullReview"], 1)]
    final_topics = build_final_questions()
    everything = full_review + final_topics

    reviewer_data = {
        "generatedAt": "2026-06-17",
        "title": "NLP Final Reviewer",
        "techniqueTitle": "NLP Task and Model Clues",
        "sources": [
            {"label": "NLP prelim exam live page", "url": "https://jrd017.github.io/ccs311-nlp-reviewer/"},
            {"label": "combinedNLP.md", "url": "local upload"},
            {"label": "Quiz 1 pasted result", "url": "local upload"},
        ],
        "overview": {
            "stats": [
                ["Quiz 1", len(quiz1)],
                ["Prelim review", len(full_review)],
                ["Final topic drill", len(final_topics)],
                ["Everything bank", len(everything)],
            ],
            "coverage": [
                ["Prelim reviewer", "NLP fundamentals, linguistic knowledge, tasks, tools, POS tagging, morphology, n-grams, LLMs, and smoothing."],
                ["Quiz 1", "The uploaded Quiz 1 questions are included as a 20-question practice mode."],
                ["Final topics", "HMM, Viterbi decoding, word embeddings, Word2Vec, GloVe, and sentiment-analysis methodology."],
                ["Combined practice", "The everything mode combines the 50-question prelim review with the 30-question final-topic drill."],
            ],
        },
        "studySections": build_study_sections(source),
        "comparisonTables": [
            {
                "title": "Syntax vs Semantics vs Pragmatics",
                "columns": ["Level", "Focus", "Exam clue"],
                "rows": [
                    ["Syntax", "Structural relationship and word order.", "Subject, object, modifiers, parse structure."],
                    ["Semantics", "Literal meaning and roles.", "Action, actor, object, word meaning."],
                    ["Pragmatics", "Speaker intention and goal in context.", "What the speaker means or wants."],
                ],
            },
            {
                "title": "Stemming vs Lemmatization",
                "columns": ["Method", "How it works", "Tradeoff"],
                "rows": [
                    ["Stemming", "Cuts words down using rules.", "Fast, but may produce non-words."],
                    ["Lemmatization", "Uses dictionaries and grammar.", "Cleaner base forms, but slower and more knowledge-based."],
                ],
            },
            {
                "title": "CBOW vs Skip-gram vs GloVe",
                "columns": ["Model", "Core idea", "Memory hook"],
                "rows": [
                    ["CBOW", "Predicts a word from context.", "Context to word."],
                    ["Skip-gram", "Predicts context from a word.", "Word to context."],
                    ["GloVe", "Learns from global co-occurrence.", "Global statistics."],
                ],
            },
        ],
        "algorithmTechniques": [
            {"name": "Tokenization", "rule": "Splits text into words, sentences, or subword units.", "clue": "Smallest processing units."},
            {"name": "NER", "rule": "Finds named people, places, organizations, and similar entities.", "clue": "Hawaii as a location."},
            {"name": "WSD", "rule": "Chooses the correct sense of an ambiguous word.", "clue": "bank as riverbank vs financial bank."},
            {"name": "Coreference", "rule": "Links pronouns and mentions to the same entity.", "clue": "it refers to dog."},
            {"name": "HMM", "rule": "Models hidden labels behind observed word sequences.", "clue": "states, observations, transitions, emissions."},
            {"name": "Embeddings", "rule": "Dense vectors that preserve semantic similarity.", "clue": "king - man + woman."},
            {"name": "Sentiment Analysis", "rule": "Classifies opinion polarity or emotion.", "clue": "reviews, positive/negative/neutral."},
        ],
        "architectureCards": [],
        "diagrams": [],
        "sourceNotes": build_source_notes(),
        "glossary": build_glossary(source),
        "quizBanks": {
            "quiz1": quiz1,
            "fullReview": full_review,
            "finalTopics": final_topics,
            "everything": everything,
        },
        "quizModes": [
            {"id": "quiz1", "title": "Quiz 1", "detail": "Uploaded Quiz 1 question set with shuffled choices.", "bank": "quiz1"},
            {"id": "fullReview", "title": "Prelim Full Review 50", "detail": "The original live-page full review bank.", "bank": "fullReview"},
            {"id": "finalTopics", "title": "Final Topic Drill", "detail": "HMM, embeddings, and sentiment-analysis methodology.", "bank": "finalTopics"},
            {"id": "everything", "title": "Combine Quiz of Everything", "detail": "Prelim full review plus final-topic drill.", "bank": "everything"},
            {"id": "mixed30", "title": "Quick Mixed 30", "detail": "A shorter randomized drill from the everything bank.", "bank": "everything", "limit": 30},
        ],
        "quizCounts": {
            "quiz1": len(quiz1),
            "fullReview": len(full_review),
            "finalTopics": len(final_topics),
            "everything": len(everything),
        },
    }

    ASSETS.mkdir(exist_ok=True)
    (ASSETS / "data.js").write_text(
        "window.REVIEWER_DATA = " + json.dumps(reviewer_data, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    (ROOT / "README.md").write_text(
        "# NLP Final Reviewer\n\n"
        "Static GitHub Pages reviewer for CCS 311 Natural Language Processing.\n\n"
        "## Contents\n\n"
        "- Quiz 1 from the uploaded result/live reviewer\n"
        "- Prelim Full Review 50 from the existing NLP live page\n"
        "- Final Topic Drill for HMM, word embeddings, and sentiment-analysis methodology\n"
        "- Combined Quiz of Everything mode\n"
        "- Study guide, full notes explorer, glossary, and comparison tables\n\n"
        "This site is served directly from the repository root with GitHub Pages. "
        "No build step or GitHub Actions workflow is required.\n",
        encoding="utf-8",
    )
    (ROOT / ".nojekyll").write_text("", encoding="utf-8")
    print(json.dumps({
        "quizCounts": reviewer_data["quizCounts"],
        "studySections": len(reviewer_data["studySections"]),
        "sourceNotes": len(reviewer_data["sourceNotes"]),
        "glossary": len(reviewer_data["glossary"]),
    }, indent=2))


if __name__ == "__main__":
    main()
