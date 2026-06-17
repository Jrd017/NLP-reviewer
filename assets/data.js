window.REVIEWER_DATA = {
  "generatedAt": "2026-06-17",
  "title": "NLP Final Reviewer",
  "techniqueTitle": "NLP Task and Model Clues",
  "sources": [
    {
      "label": "NLP prelim exam live page",
      "url": "https://jrd017.github.io/ccs311-nlp-reviewer/"
    },
    {
      "label": "combinedNLP.md",
      "url": "local upload"
    },
    {
      "label": "Quiz 1 pasted result",
      "url": "local upload"
    }
  ],
  "overview": {
    "stats": [
      [
        "Quiz 1",
        20
      ],
      [
        "Prelim review",
        50
      ],
      [
        "Final topic drill",
        30
      ],
      [
        "Everything bank",
        80
      ]
    ],
    "coverage": [
      [
        "Prelim reviewer",
        "NLP fundamentals, linguistic knowledge, tasks, tools, POS tagging, morphology, n-grams, LLMs, and smoothing."
      ],
      [
        "Quiz 1",
        "The uploaded Quiz 1 questions are included as a 20-question practice mode."
      ],
      [
        "Final topics",
        "HMM, Viterbi decoding, word embeddings, Word2Vec, GloVe, and sentiment-analysis methodology."
      ],
      [
        "Combined practice",
        "The everything mode combines the 50-question prelim review with the 30-question final-topic drill."
      ]
    ]
  },
  "studySections": [
    {
      "id": "fundamentals",
      "group": "Prelim Foundations",
      "title": "Fundamental Definitions",
      "summary": "Core NLP vocabulary from the prelim reviewer.",
      "points": [
        "Natural Language Processing: A branch of AI and computational linguistics that makes human language accessible to computers so they can understand, interpret, generate, translate, summarize, classify, and answer questions.",
        "Natural Language: Human communication languages such as English, Tagalog, Spanish, or Chinese. They are rich, complex, ambiguous, culture-dependent, and always evolving.",
        "Alphabet: A finite, non-empty set of symbols or characters.",
        "Word / String: In formal language theory, a word is any finite string over an alphabet. In NLP, a string is any character sequence, while a word is a meaningful recognized sequence in a language.",
        "Formal Language: A set of strings formed from a finite set of symbols called an alphabet.",
        "Language Processing: The general act of analyzing or manipulating language, including human language processing and computational language processing.",
        "Computational Linguistics: The study of language where computational methods support linguistic investigation. NLP focuses more on algorithms and applications around human language."
      ]
    },
    {
      "id": "linguistic-levels",
      "group": "Prelim Foundations",
      "title": "Linguistic Knowledge Levels",
      "summary": "The machine needs language knowledge from sound up to discourse.",
      "points": [
        "Phonetics and Phonology: Knowledge about linguistic sounds, how sounds are physically formed, and how sound systems are organized.",
        "Morphology: Knowledge of meaningful word components, including roots, bases, prefixes, suffixes, infixes, and morphemes.",
        "Syntax: Knowledge of structural relationships between words and how words are ordered or grouped.",
        "Semantics: Knowledge of literal meaning, including actions, actors, objects, roles, and meaning relationships.",
        "Pragmatics: Knowledge of meaning in relation to speaker goals, intentions, politeness, indirect meaning, and real-world use.",
        "Discourse: Knowledge of language units larger than one utterance, such as conversation structure, turn taking, and threads of meaning."
      ]
    },
    {
      "id": "tasks-workflow",
      "group": "NLP Tasks",
      "title": "Task Categories and Workflow",
      "summary": "NLP work usually moves from cleaning to analysis to higher-level applications.",
      "points": [
        "tag: title",
        "tag: title",
        "tag: title",
        "Workflow: Data Gathering -> Preprocessing -> POS Tagging & Lemmatization -> Parsing / Chunking -> NER, WSD & Coreference -> Higher-Level Tasks"
      ]
    },
    {
      "id": "tools",
      "group": "Tools",
      "title": "NLP Tools",
      "summary": "Remember each Python library by its strongest use case.",
      "points": [
        "NLTK: Tokenization, POS tagging, NER, classification, sentiment analysis, chatbot packages. | Recommendation systems, sentiment analysis, building chatbots. | Easy learning and broad educational NLP toolkit.",
        "spaCy: Tokenization, POS tagging, NER, classification, sentiment analysis, dependency parsing, word vectors. | Autocomplete, autocorrect, review analysis, summarization. | Fast, production-ready NLP.",
        "Gensim: Latent semantic analysis, non-negative matrix factorization, TF-IDF. | Document vectors, text similarity, text summarization, topic modeling. | Topic modeling and similarity specialist.",
        "Pattern: Tokenization, POS tagging, NER, parsing, sentiment analysis. | Spelling correction, SEO, sentiment analysis. | Straightforward syntax for student-friendly NLP work.",
        "TextBlob: POS tagging, noun phrase extraction, sentiment analysis, classification, translation, parsing, WordNet integration. | Sentiment analysis, spelling correction, translation and language detection. | Simple text processing built on friendly APIs."
      ]
    },
    {
      "id": "pos-morphology",
      "group": "POS and Morphology",
      "title": "POS Tagging and Morphological Analysis",
      "summary": "POS tagging labels grammar roles; morphology studies meaningful word parts.",
      "points": [
        "Syntax: Sentence structure: how words relate grammatically.",
        "Morphology: Word structure: how words are formed from morphemes.",
        "Morpheme: The smallest meaning-bearing unit in a language. Example: un- + happy + -ness.",
        "POS Tagging: Labeling each word with a grammatical category such as noun, verb, adjective, adverb, determiner, or preposition.",
        "Penn Treebank Tags: Common tags include NN for noun, VB for verb, JJ for adjective, RB for adverb, and IN for preposition.",
        "Ambiguity: A word can have different POS tags depending on context, such as 'book' as noun or verb, or 'Can you can a can?'.",
        "Rule-Based: Uses hand-crafted rules and dictionary lookups. Example: words ending in -ly are often adverbs.",
        "Statistical: Uses probabilities learned from annotated corpora, such as HMMs and CRFs.",
        "Neural Network-Based: Uses RNNs, LSTMs, Bi-LSTMs, or Transformers to learn context from raw text."
      ]
    },
    {
      "id": "language-models",
      "group": "Language Models",
      "title": "N-grams, LLMs, and Smoothing",
      "summary": "Language models estimate sequence likelihood; smoothing handles unseen events.",
      "points": [
        "Language Model: A model that predicts how likely a sentence is or what word is likely to come next.",
        "N-gram: A sequence of N words. Unigram: one word. Bigram: two words. Trigram: three words.",
        "N-gram Probability: A bigram model approximates sentence probability by multiplying conditional probabilities such as P(love | I) and P(pizza | love).",
        "N-gram Limits: Unseen n-grams get zero probability, context is fixed to N-1 words, and the model does not deeply understand meaning.",
        "Large Language Models: Models such as GPT, BERT, and LLaMA trained on massive corpora using neural networks and Transformers.",
        "GPT vs BERT: GPT is decoder-based and predicts the next word left-to-right. BERT is encoder-based and uses bidirectional context to predict masked words.",
        "Smoothing: Adjusts probabilities so unseen n-grams get non-zero probability.",
        "Laplace / Add-One: Adds 1 to all counts. Simple and avoids zero probability, but can overestimate unseen events.",
        "Add-k: Adds a smaller value such as 0.1 instead of 1 to reduce over-adjustment.",
        "Good-Turing: Uses the frequency of rare events to redistribute probability mass to rare and unseen events.",
        "Kneser-Ney: Considers how many unique contexts a word appears in, not only raw frequency.",
        "Backoff: Uses lower-order n-grams when a higher-order n-gram is unseen.",
        "Interpolation: Blends unigram, bigram, and trigram probabilities using weights."
      ]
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
        "The Viterbi algorithm decodes the most probable hidden-state sequence."
      ]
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
        "Embeddings improve on one-hot vectors by preserving relationships between words."
      ]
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
        "Reports should include metrics, interpretation, and reflection on improvements."
      ]
    }
  ],
  "comparisonTables": [
    {
      "title": "Syntax vs Semantics vs Pragmatics",
      "columns": [
        "Level",
        "Focus",
        "Exam clue"
      ],
      "rows": [
        [
          "Syntax",
          "Structural relationship and word order.",
          "Subject, object, modifiers, parse structure."
        ],
        [
          "Semantics",
          "Literal meaning and roles.",
          "Action, actor, object, word meaning."
        ],
        [
          "Pragmatics",
          "Speaker intention and goal in context.",
          "What the speaker means or wants."
        ]
      ]
    },
    {
      "title": "Stemming vs Lemmatization",
      "columns": [
        "Method",
        "How it works",
        "Tradeoff"
      ],
      "rows": [
        [
          "Stemming",
          "Cuts words down using rules.",
          "Fast, but may produce non-words."
        ],
        [
          "Lemmatization",
          "Uses dictionaries and grammar.",
          "Cleaner base forms, but slower and more knowledge-based."
        ]
      ]
    },
    {
      "title": "CBOW vs Skip-gram vs GloVe",
      "columns": [
        "Model",
        "Core idea",
        "Memory hook"
      ],
      "rows": [
        [
          "CBOW",
          "Predicts a word from context.",
          "Context to word."
        ],
        [
          "Skip-gram",
          "Predicts context from a word.",
          "Word to context."
        ],
        [
          "GloVe",
          "Learns from global co-occurrence.",
          "Global statistics."
        ]
      ]
    }
  ],
  "algorithmTechniques": [
    {
      "name": "Tokenization",
      "rule": "Splits text into words, sentences, or subword units.",
      "clue": "Smallest processing units."
    },
    {
      "name": "NER",
      "rule": "Finds named people, places, organizations, and similar entities.",
      "clue": "Hawaii as a location."
    },
    {
      "name": "WSD",
      "rule": "Chooses the correct sense of an ambiguous word.",
      "clue": "bank as riverbank vs financial bank."
    },
    {
      "name": "Coreference",
      "rule": "Links pronouns and mentions to the same entity.",
      "clue": "it refers to dog."
    },
    {
      "name": "HMM",
      "rule": "Models hidden labels behind observed word sequences.",
      "clue": "states, observations, transitions, emissions."
    },
    {
      "name": "Embeddings",
      "rule": "Dense vectors that preserve semantic similarity.",
      "clue": "king - man + woman."
    },
    {
      "name": "Sentiment Analysis",
      "rule": "Classifies opinion polarity or emotion.",
      "clue": "reviews, positive/negative/neutral."
    }
  ],
  "architectureCards": [],
  "diagrams": [],
  "sourceNotes": [
    {
      "id": "combined-1",
      "source": "combinedNLP.md",
      "title": "05 - HMM and Word Embeddings.pptx",
      "body": "# HMM & and Word Embeddings\n\n# HMM & and Word Embeddings\n1.  What Is an Hidden Markov Model?\nA statistical model where the system being modeled is assumed to be a Markov process with hidden states.\nCommonly used in sequence labeling tasks like Part-of-Speech tagging and Named Entity Recognition (NER).\n\n# Hidden Markov Model (HMM)\nKey Concepts:\nStates:\nHidden labels (e.g., Noun, Verb, B-PER, I-ORG, etc.)\nObservations:\nActual words in a sentence.\nTransition Probabilities:\nLikelihood of going from one state to another.\nEmission Probabilities:\nLikelihood of a word being emitted by a state.\n\n# Hidden Markov Model\nSample Visual Representation:\n\n[image omitted from source notes]\n\n# Hidden Markov Model\nWhy HMM in NLP?\nModels the sequence nature of language.\nBalances contextual flow using probabilities.\nSuitable for tasks requiring context-based decisions.\n\n# Hidden Markov Model\nSimple Formula:\nTo find the most probable tag sequence:\n\n argmax P(states | observations)\n\n Example:   “He eats fish”\nobservations = the actual sentence (\"He eats fish\")\nstates = the possible tags for those words (PRON, VERB, NOUN)\nP(states | observations) = probability that a certain tag sequence generated this sentence\nargmax = choose the tag sequence that has the highest probability\n\n# Hidden Markov Model\nSimple Formula:\nTo find the most probable tag sequence:\n\n argmax P(states | observations)\n\n Use Viterbi Algorithm for decoding.\n\n# Hidden Markov Model\nExample (POS Tagging):\n\n[image omitted from source notes]\n\n# Word Embeddings\n2. What Are Word Embeddings?\nVector representations of words in a continuous vector space, capturing semantic similarity.\nUnlike one-hot encoding, embeddings preserve relationships (e.g., king - man + woman ≈ queen).\n\n# Word Embeddings\n2.1  Word2Vec\nCreated by Google (2013).\nTwo architectures:\nCBOW (Continuous Bag of Words): Predicts a word from context.\nSkip-gram: Predicts context from a word.\n\n*** context - the surrounding words or sentence where the word appears.\n- helps us understand the meaning of a word\n\n# Word Embeddings\n2.1  Word2Vec\nExample (Using Gensim):\n\n[image omitted from source notes]\n\n# Word Embeddings\n2.2  GloVe (Global Vectors)\nDeveloped by Stanford.\nUses global word-word co-occurrence matrix.\nTrained on massive corpora like Wikipedia and Gigaword.\n\n# Word Embeddings\n2.2  Difference from Word2Vec:\nWord2Vec is local (context window).\nGloVe is global (co-occurrence stats across corpus).\n\n# Word Embeddings\n2.1  GloVe\n\t Example (Using Gensim):\n\n[image omitted from source notes]\n\n# Word Embeddings\nWhy Are Word Embeddings Useful?\nProvide numerical inputs for ML/DL models.\nCapture semantic meaning and relationships.\nImprove performance in tasks like:\nSentiment analysis\nTranslation\nWSD & NER\n\n---"
    },
    {
      "id": "combined-2",
      "source": "combinedNLP.md",
      "title": "Detailed Processes for Sentiment Analysis (Methodology)_ CCS 311-CS33S1 - Natural Language Processing.pdf",
      "body": "6/15/26, 9:50 AM\n\nDetailed Processes for Sentiment Analysis (Methodology): CCS 311-CS33S1 - Natural Language Processing\n\nDetailed Processes for Sentiment\n\nAnalysis (Methodology)\n\nThis methodology outlines the basic sequential tasks that each group should carry out\n\nto complete a sentiment analysis activities using social media data.\n\n1. Data Gathering\n\nSources: Social media platforms (Twitter/X, Facebook)\n\nMethod: Manual collection or automated scraping (if tools are allowed)\n\nContent: e.g. Posts relevant to the Iran-Israel war\n\nTarget Quantity: Minimum of 30–50 posts per student\n\n2. Data Aggregation\n\nAll group members combine their collected posts into a single dataset.\nCommon fields:\n\nPost ID\n\nOriginal Text\n\nSource  (e.g., Twitter, Facebook)\n\n3. Data Preprocessing\n\n     This step transforms raw text into structured, clean input for modeling.\n\n     Tasks:\n\nRemove URLs, mentions, hashtags, emojis, special characters\nConvert text to lowercase\n\nRemove punctuation and numbers\nRemove stop words (e.g., \"the\", \"is\", \"na\", \"ang\")\nTokenization (splitting into words)\nLemmatization or stemming (optional)\n\nOther related tasks\nAdd a  Cleaned Text  column\n\n4. Sentiment Labeling\n\nhttps://tip.instructure.com/courses/77182/pages/detailed-processes-for-sentiment-analysis-methodology?module_item_id=9000558\n\n1/4\n\n\f6/15/26, 9:50 AM\n\nDetailed Processes for Sentiment Analysis (Methodology): CCS 311-CS33S1 - Natural Language Processing\n\nEach post must be labeled as Positive, Negative, or Neutral\n\nTwo ways to label:\n\nManual annotation by group members (recommended for small datasets)\n\nOr using lexicon-based tools like VADER/TextBlob (optional for automation)\n\nAdd a new column: \" Sentiment_Label\"\n\n5. Feature Extraction (Vectorization)\n\nTo convert text into numeric input for machine learning.\n\n         Techniques:\n\nBag of Words (BoW)\n\nTF-IDF (Term Frequency–Inverse Document Frequency)\n\nOptional: Word Embeddings (e.g., Word2Vec, GloVe if advanced)\n\n         Use Python libraries like scikit-learn, NLTK, or spaCy.\n\n    IMPORTANT NOTES:\n\nFeatures are individual measurable properties or characteristics of the data being\nanalyzed. They serve as the input variables that a machine learning model uses to learn\npatterns and make predictions.\n\nIn a structured dataset, features are usually represented as columns (e.g., age, height,\nincome).\nIn image analysis, features might be edges, textures, or colors.\nIn text processing, features could be word counts, word embeddings, or sentiment\n\nscores.\n\nFeature extraction is the process of transforming raw data into a set of meaningful\n\nfeatures that can be used for analysis or modeling. It often involves:\n\nSelecting relevant information\nReducing data complexity\nConverting non-numeric data (like images, text, or audio) into numeric form\n\nFeature extraction is crucial when working with:\n\nImages (e.g., extracting edge directions, shapes)\nAudio (e.g., extracting pitch, energy, MFCCs)\nText (e.g., extracting TF-IDF scores, topic vectors)\n\n6. Dataset Splitting\n\nhttps://tip.instructure.com/courses/77182/pages/detailed-processes-for-sentiment-analysis-methodology?module_item_id=9000558\n\n2/4\n\n\f6/15/26, 9:50 AM\n\nDetailed Processes for Sentiment Analysis (Methodology): CCS 311-CS33S1 - Natural Language Processing\n\nSplit the labeled dataset into:\n\nTraining Set (e.g., 70%)\n\nTesting Set (e.g., 30%)\n\nIf possible: Use Stratified Sampling to preserve class balance\n\nNOTE:\n\nA class refers to a category or label that the data points belong to.\n\nIt is the target output (or dependent variable) that the model is trying to predict.\n\n7. Model Development\n\nUse one or more machine learning algorithms to build the sentiment classifier.\n\nSuggested Models:\n\nNaïve Bayes\nLogistic Regression\nSupport Vector Machine (SVM)\nDecision Tree / Random Forest\n\nOptional (advanced): LSTM, Bi-GRU, BERT (for NLP)\n\nTools: Python (with scikit-learn or Keras), or WEKA, or RapidMiner\n\n8. Model Training\n\nTrain the selected model(s) using the training data\nTune hyperparameters if needed\n\n9. Model Testing and Evaluation\n\nUse the testing set to evaluate model performance.\n\nMetrics to report:\n\nAccuracy  :  How often the model gets the correct answer overall.\n\nPrecision  :  Out of all the times the model said “Yes” (or predicted a positive class), how\nmany were actually correct?\n\nRecall        :  Out of all the actual positive cases, how many did the model correctly\n\nidentify?\nF1-Score  :  It’s useful when you want a single number to judge performance, especially\n\nwhen data is imbalanced\n\nhttps://tip.instructure.com/courses/77182/pages/detailed-processes-for-sentiment-analysis-methodology?module_item_id=9000558\n\n3/4\n\n\f6/15/26, 9:50 AM\n\nDetailed Processes for Sentiment Analysis (Methodology): CCS 311-CS33S1 - Natural Language Processing\n\nKappa Statistic  :  It checks how well your model did compared to random guessing\nOptional: Confusion Matrix, ROC Curve, AUC\n\n10. Result Interpretation and Reflection\n\nInterpret what the results say about people's sentiment regarding the Iran-Israel war\n\nReflect on:\n\nWhich model performed best and why?\n\nWhat were the most common sentiments observed?\nWhat preprocessing decisions had the biggest impact?\n\nFinal Outputs:\n\nEach group should submit the following:\n\n1. Labeled and Cleaned Dataset ( .csv )\n\n2. Code or Workflow (Jupyter notebook, Python script, or RapidMiner file)\n3. Model Evaluation Report ( .docx  or  .pdf )\n\nMethodology summary\n\nPreprocessing summary\nModel results and analysis\n\nScreenshots or graphs (confusion matrix, etc.)\n\n4. Reflection – Insights on what they learned and could improve.\n\nhttps://tip.instructure.com/courses/77182/pages/detailed-processes-for-sentiment-analysis-methodology?module_item_id=9000558\n\n4/4\n\n---"
    },
    {
      "id": "combined-3",
      "source": "combinedNLP.md",
      "title": "Intro to Natural Language Processing.pptx",
      "body": "# Welcome to NLP Course! (by ChatGPT!)\nWelcome to the Natural Language Processing course!\n\nNLP is an exciting and rapidly growing field that deals with the interaction between computers and human language.\n\nIn this course, you will learn about the techniques and algorithms used to analyze  and  understand  human  language,  and  you  will  have  the opportunity to apply these techniques to real-world problems.\n\nWhether you are a computer science student, a linguist, or just someone with an interest in language and technology, this course will provide you with a solid foundation in NLP and its applications.\nLet's dive in and discover the amazing possibilities of NLP together!\n2\n\n# We are Waiting for GPT-4\n\n[image omitted from source notes]\n\nNovember 2022\n2\n\n# About the Course\n\n# Course Description\nThis course provides an introduction to the field of computational linguistics, aka natural language processing (NLP) providing a theoretical foundation and hands-on (lab-style) practice in computational approaches for processing natural language text. We will discuss problems involving different language system components (such as meaning in context and linguistic structures)\n4\n\n# Course Learning Outcomes\nDescribe the fundamental concepts and techniques of natural language processing\n\nAnalyze the performance of a natural language processing system by applying the proper evaluation measures\n\nDesign and implement real applications using natural language processing systems\n\nAnalyze large volume text data generated from a range of real-world applications\n5\n\n# Course Textbooks\nSpeech and Language Processing An Introduction to Natural Language Processing, Computational Linguistics, and Speech Recognition (Third Edition) by Daniel Jurafsky and James\nH. Martin\nDraft available online: https://web.stanford.edu/~jurafsky/slp3/ed3book.pdf and here\nNatural Language Processing by Jacob Eisenstein, 2018. Available online:\nhttps://cseweb.ucsd.edu/~nnakashole/teaching/eisenstein-nov18.pdf\nNatural Language Processing with Python by Steven Bird, Ewan Klein, and Edward Loper\nhttps://www.nltk.org/book/\nSpeech and Language Processing https://web.stanford.edu/~jurafsky/slp3/\nHugging Face Tutorial https://huggingface.co/course/chapter1/1\n6\n\n# What is Natural Language Processing (NLP)?\n\n# What is Natural Language Processing (NLP)?\nNatural language processing is the set of methods for making human language accessible to computers\n(Jacob Eisenstein)\n\n[image omitted from source notes]\n8\n\n# What is Natural Language Processing (NLP)?\nNatural language processing is the field at the intersection of Computer science (Artificial intelligence) and linguistics\n(Christopher Manning)\n\n[image omitted from source notes]\n9\n\n# What is Natural Language Processing (NLP)?\nMake computers to understand natural language to do certain task humans can do such as Machine translation, Summarization, Questions answering\n\n(Behrooz Mansouri)\n\n[image omitted from source notes]\n10\n\n# Example: Conversational Agent\nConversational agents contain:\nSpeech recognition\nLanguage analysis\nDialogue processing\nInformation retrieval\nText to speech\n\n[image omitted from source notes]\n2001: A Space Odyssey – HAL 9000\nHAL  is  an  artificial  agent  capable  of  such  advanced language-processing behavior as speaking and understanding English, and at a crucial moment in the plot, even reading lips\n11\n\n# Natural Language Processing: Terms\nNatural language refers to the language that humans use to communicate with each other, such as English, Spanish, or Chinese\n\nProcessing - as distinguished from data processing\n\nQuestion: How is data processing and natural language processing different?\n12\n\n# Natural Language Processing vs Computational Linguistics\nIn linguistics, language is the object of study\nComputational methods may be brought to bear, just as in scientific disciplines like computational biology and computational astronomy, but they play only a supporting role\n\nIn contrast, natural language processing is focused on the design and analysis of computational algorithms and representations for processing natural human language\nThe goal of natural language processing is to provide new computational capabilities around human language: for example, extracting information from texts, translating between languages, answering questions, holding a conversation, taking instructions\n13\n\n# Knowledge Requirement for Machine\nMachines require much broader and deeper knowledge of language\nWhat does HAL need?\nRecognize words from an audio signal and to generate an audio signal from a sequence of words\nknowledge about phonetics and phonology: how words are pronounced in terms of sequences of sounds\nHAL is capable of producing contractions like I’m and can’t\nknowledge about morphology, the way words break down into component parts that carry meanings\nHAL must use structural knowledge to properly string together the words that constitute its response\nknowledge needed to order and group words comes under the heading of syntax\n…\n14\n\n# Knowledge Requirement for Machine\nPhonetics and Phonology: knowledge about linguistic sounds\nMorphology: knowledge of the meaningful components of words\nSyntax: knowledge of the structural relationships between words\nSemantics: knowledge of meaning\nPragmatics: knowledge of the relationship of meaning to the goals and intentions of the speaker\nDiscourse: knowledge about linguistic units larger than a single utterance\n15\n\n# Phonetics and Phonology\nPhonetics and Phonology: knowledge about linguistic sounds\nThe study of:\nlanguage sounds how they are physically formed;\nsystems of discrete sounds, e.g. languages’ syllable structure\ndis-k&-'nekt\tdisconnect\n16\n\n# Morphology\nMorphology: knowledge of the meaningful components of words\nThe study of the sub-word units of meaning\n\n[image omitted from source notes]\n17\n\n# Syntax\nSyntax: knowledge of the structural relationships between words\nThe study of the structural relationships between words\nI know that you and Frank were planning to disconnect me.\n\n[image omitted from source notes]\n18\n\n# Semantics\nSemantics: knowledge of meaning\nThe study of the literal meaning\nI know that you and Frank were planning to disconnect me.\nACTION = disconnect\nACTOR = you and Frank\nOBJECT = me\n19\n\n# Pragmatics\nPragmatics: knowledge of the relationship of meaning to the goals and intentions of the speaker\nThe study of how language is used to accomplish goals\nWhat should you conclude from the fact I said something?\nHow should you react?\nI’m sorry Dave, I’m afraid I can’t do that.\nIncludes notions of polite and indirect styles\n20\n\n# Discourse\nDiscourse: knowledge about linguistic units larger than a single utterance\nThe study of linguistic units larger than a single utterance\nThe structure of conversations:\nturn taking, thread of meaning\n21\n\n# Syntax vs. Semantics\nColorless green ideas sleep furiously. (example by Noam Chomsky 1957)\n\n[image omitted from source notes]\n\n[image omitted from source notes]\nNoam Chomsky\nThe most cited person alive\n22\n\n# Semantics vs. Pragmatics\nWhat does \"You have a green light” mean?\n□ You are holding a green light bulb?\n□ You have a green light to cross the street?\n□ You can go ahead with your plan?\n\n[image omitted from source notes]\n\n[image omitted from source notes]\n\n[image omitted from source notes]\n23\n\n---"
    },
    {
      "id": "combined-4",
      "source": "combinedNLP.md",
      "title": "Introduction to NLP_ CCS 311-CS33S1 - Natural Language Processing.pdf",
      "body": "6/15/26, 9:49 AM\n\nIntroduction to NLP: CCS 311-CS33S1 - Natural Language Processing\n\nIntroduction to NLP\n\nWhat is Natural Language Processing (NLP)?\n\nUnderstanding Natural Language\n\nComputers and machines excel at processing structured data, such as that found in spreadsheets or\n\ndatabases. However, humans typically communicate using natural language—words and sentences\n\nthat are unstructured and often ambiguous. Natural Language Processing (NLP) aims to bridge this\n\ngap by enabling computers to understand and interpret human language meaningfully.\n\nNatural language is essentially the language we use to communicate with each other, comprising\n\nwords, sounds, and sentences structured in ways that humans mutually understand. In the context of\n\nNLP, the goal is to develop computational methods that allow machines to process and analyze large\n\namounts of natural language data, extracting meaningful information and insights from it.\n\nThe Significance of NLP\n\nNLP is a subfield of artificial intelligence (AI) that focuses on the interaction between computers and\n\nhumans through language. It encompasses a range of techniques and methods used to analyze text,\nunderstand its content, and generate appropriate responses.\n\nFor example, consider your email inbox. Many email services use NLP to automatically classify\n\nemails as spam or non-spam. The email service analyzes the text of incoming emails, interprets the\ncontent, and decides whether the email should be flagged as spam based on its analysis.\n\nHistorical Perspective of NLP\n\nThe evolution of NLP has been shaped by contributions from multiple disciplines, including\n\nlinguistics, computer science, and artificial intelligence. Here's a brief overview of the key milestones\nin the history of NLP:\n\n1. Early Days and Rule-Based Systems (1950s-1960s): Initial NLP systems relied heavily on rule-\n\nbased methods, where linguists and programmers created manual rules for parsing and\nunderstanding text. Early machine translation experiments, like the Georgetown-IBM project in\n1954, were among the first attempts to process natural language using computers.\n\n2. Statistical Methods (1980s): The 1980s marked a significant shift with the introduction of\n\nstatistical methods in NLP. Probabilistic models, such as Hidden Markov Models (HMMs), began\nto replace rule-based systems, allowing for more flexible and accurate language processing.\n\n3. Machine Learning (1990s-2000s): The rise of machine learning algorithms, including Support\n\nVector Machines (SVMs) and Conditional Random Fields (CRFs), further advanced NLP. These\n\nhttps://tip.instructure.com/courses/77182/pages/introduction-to-nlp?module_item_id=9000523\n\n1/4\n\n\f6/15/26, 9:49 AM\n\nIntroduction to NLP: CCS 311-CS33S1 - Natural Language Processing\n\ntechniques enabled the development of more sophisticated models for tasks like named entity\n\nrecognition, sentiment analysis, and text classification.\n\n4. Deep Learning (2010s): The advent of deep learning revolutionized NLP. Recurrent Neural\n\nNetworks (RNNs) and Long Short-Term Memory (LSTM) networks brought significant\n\nimprovements in language modeling and understanding. The introduction of the Transformer\n\narchitecture and models like BERT (Bidirectional Encoder Representations from Transformers)\n\nfurther enhanced the capabilities of NLP systems.\n\n5. Modern NLP (2020s and Beyond): Today, NLP leverages advanced deep learning techniques\n\nand large-scale pre-trained models like GPT-3. These models can perform a wide range of\n\nlanguage tasks with remarkable accuracy and are used in applications such as chatbots, virtual\n\nassistants, and automated text analysis.\n\nApplications of NLP\n\nNLP has a broad range of applications, including but not limited to:\n\nText Classification: Automatically categorizing text into predefined categories (e.g., spam\ndetection, sentiment analysis).\nMachine Translation: Translating text from one language to another (e.g., Google Translate).\nNamed Entity Recognition (NER): Identifying and classifying entities (e.g., people,\norganizations) within text.\nSentiment Analysis: Determining the sentiment expressed in a piece of text (e.g., positive,\nnegative, neutral).\nQuestion Answering: Developing systems that can answer questions posed in natural language\n\n(e.g., virtual assistants).\n\nNLP continues to evolve, driven by advances in AI and machine learning, and it plays an increasingly\nimportant role in enabling machines to understand and interact with human language effectively.\n\nApplications of NLP:\n\nMachine Translation.\nSpeech Recognition.\n\nSentiment Analysis.\nQuestion Answering.\nSummarization of Text.\nChatbot.\nIntelligent Systems.\nText Classifications.\nCharacter Recognition.\nSpell Checking.\nSpam Detection.\n\nhttps://tip.instructure.com/courses/77182/pages/introduction-to-nlp?module_item_id=9000523\n\n2/4\n\n\f6/15/26, 9:49 AM\n\nIntroduction to NLP: CCS 311-CS33S1 - Natural Language Processing\n\nAutocomplete.\n\nNamed Entity Recognition.\n\nPredictive Typing.\n\nUnderstanding Natural Language Processing (NLP):\n\nFigure 1: Revealing, listening, and understand.\n\nWe, as humans, perform natural language processing (NLP) considerably well, but even then, we are\nnot perfect. We often misunderstand one thing for another, and we often interpret the same\nsentences or words differently.\n\nFor instance, consider the following sentence, we will try to understand its interpretation in many\ndifferent ways:\n\nExample 1:\n\nFigure 2: NLP example sentence with the text: “I saw a man on a hill with a telescope.”\n\nThese are some interpretations of the sentence shown above.\n\nhttps://tip.instructure.com/courses/77182/pages/introduction-to-nlp?module_item_id=9000523\n\n3/4\n\n\f6/15/26, 9:49 AM\n\nIntroduction to NLP: CCS 311-CS33S1 - Natural Language Processing\n\nThere is a man on the hill, and I watched him with my telescope.\nThere is a man on the hill, and he has a telescope.\n\nI’m on a hill, and I saw a man using my telescope.\nI’m on a hill, and I saw a man who has a telescope.\n\nThere is a man on a hill, and I saw him something with my telescope.\n\nExample 2:\n\nFigure 3: NLP example sentence with the text: “Can you help me with the can?”\n\nIn the sentence above, we can see that there are two “can” words, but both of them have different\n\nmeanings. Here the first “can” word is used for question formation. The second “can” word at the end\n\nof the sentence is used to represent a container that holds food or liquid.\n\nHence, from the examples above, we can see that language processing is not “deterministic” (the\n\nsame language has the same interpretations), and something suitable to one person might not be\n\nsuitable to another. Therefore, Natural Language Processing (NLP) has a non-deterministic\napproach. In other words, Natural Language Processing can be used to create a new intelligent\n\nsystem that can understand how humans understand and interpret language in different situations.\n\nReferences\n\nGhosh, S., & Gunning, D. (2019). Natural Language Processing Fundamentals. Packt Publishing.\nVarious online resources and articles on the history and development of NLP.\n\nhttps://tip.instructure.com/courses/77182/pages/introduction-to-nlp?module_item_id=9000523\n\n4/4\n\n---"
    },
    {
      "id": "combined-5",
      "source": "combinedNLP.md",
      "title": "N-gram Language Model.pptx",
      "body": "# N-gram Language Models, Smoothing Techniques\n\n# RECAP: POS Tagging and Morphological Analysis\nPart-of-Speech (POS) Tagging\nAssigning grammatical categories to words:\nHelps models understand syntax and context.\n\n# RECAP: POS Tagging and Morphological Analysis\nMorphological Analysis\nBreaking down words into morphemes (smallest units of meaning):\nExample: “Unhappiness”\nun- (prefix) + happy (root) + -ness (suffix)\n\nUse cases:\nLemmatization (turning “running” into “run”)\nSpell checkers, machine translation, sentiment detection\n\n# What is a Language Model?\npredicts how likely a sentence is.\nit answers: \"What’s the probability of this word coming next?\"\n\nExample:\n “I not love this product.” → Unnatural “I do not love this product.” → Natural\n\nLanguage models help in predicting this “naturalness.”\n\n# N-gram Language Models\nAn N-gram is a sequence of N words\nUnigram: “love”\nBigram: “not love”\nTrigram: “do not love”\n\n# N-gram Language Models\nProbability Estimate\nFor a bigram model:\nP(w1, w2, w3) ≈ P(w1) × P(w2 | w1) × P(w3 | w2)\n\nExample:\nSentence: \"I love pizza\"\nP(\"love\" | \"I\") = 0.45\nP(\"pizza\" | \"love\") = 0.60\nSo, P(\"I love pizza\") ≈ P(\"I\") × 0.45 × 0.60\n\n# N-gram Language Models\nPractical Examples of N-grams\n\nChatbot Input Prediction\nUser types: “I do not” → System predicts:\n“want” (high probability)\n“love” (lower)\n“know” (lowest)\n\n# N-gram Language Models\nPractical Examples of N-grams\n\nSentiment Analysis\nSentence: “I not love this movie.”\nBigram \"not love\" is a negative pattern.\nTrigram: “do not love” is even more accurate.\n\nN-gram patterns can help classify sentiment.\n\n# N-gram Language Models\nPractical Examples of N-grams\n\nSearch Engine Autocomplete\nHow????????\n\n# N-gram Language Models\nLimitations of N-gram Models\nUnseen N-grams = 0 Probability\nIf “not impressed” never appears in training data → zero score\nFixed window (not long range)\nA trigram model can’t capture dependencies beyond 2 words\nNo deep understanding\nIt doesn’t know the meaning of “not love” or “hate”\n\n# Large Language Models (LLMs)\nLLMs like GPT, BERT, and LLaMA are trained on massive corpora and learn patterns over long-range dependencies\nUse neural networks (especially Transformers)\n\n# Large Language Models (LLMs)\nAdvantages over N-gram models:\n\n| Feature | N-gram | LLMs |\n| --- | --- | --- |\n| Context length | Fixed (N-1) | Long context (hundreds+ words) |\n| Semantic understanding | ❌ | ✅ |\n| Handles unseen words | ❌ (needs smoothing) | ✅ (via embeddings) |\n| Generalization | Poor | Strong |\n\n# Large Language Models (LLMs)\nExamples:\nLLM Chatbots: Generative Pre-trained Transformer (GPT) detects that “I not love this” is negative without seeing that exact phrase before.\nTranslation: Bidirectional Encoder Representations from Transformers (BERT) translates meaning, not just word-by-word equivalents.\n\n# Large Language Models (LLMs)\n| Feature | GPT | BERT |\n| --- | --- | --- |\n| Architecture Type | Decoder-based Transformer | Encoder-based Transformer |\n| Training Direction | Left-to-right (unidirectional) | Bidirectional (reads left and right context) |\n| Training Objective | Next word prediction (causal language modeling) | Masked language modeling (predict missing word in sentence) |\n| Input Format | Predict the next word given previous words | Fill in the masked word using full sentence context |\n\n# Large Language Models (LLMs)\n| Feature | GPT | BERT |\n| --- | --- | --- |\n| Context Handling | One-directional (past to future) | Bi-directional (past and future at once) |\n| Best For | Text generation, chatbots, creative writing | Question answering, classification, summarization |\n| Output | One word at a time (sequence generation) | Entire sentence representation or specific word embedding |\n\n# Large Language Models (LLMs)\n| Feature | GPT | BERT |\n| --- | --- | --- |\n| Use Case Examples | ChatGPT, Copilot, content generation | Google Search (featured snippets), BERT-based Q&A systems |\n| Notable Models | GPT-2, GPT-3, GPT-4 (OpenAI) | BERT, RoBERTa, DistilBERT (Google and others) |\n| Pretraining Dataset Size | Hundreds of billions of tokens | Large-scale corpora like Wikipedia + BooksCorpus |\n| Fine-tuning Friendly? | Yes (e.g., GPT-3.5 fine-tuned for chat) | Yes (e.g., BERT fine-tuned for classification, NER, QA) |\n\n---"
    },
    {
      "id": "combined-6",
      "source": "combinedNLP.md",
      "title": "NLP Tools_ CCS 311-CS33S1 - Natural Language Processing.pdf",
      "body": "6/15/26, 9:49 AM\n\nNLP Tools: CCS 311-CS33S1 - Natural Language Processing\n\nNLP Tools\n\na. NLTK:\n\nNLTK programs due to its ease of use.\n\nFeatures:\n\nTokenization.\n\nPart Of Speech tagging (POS).\n\nNamed Entity Recognition (NER).\n\nClassification.\n\nSentiment analysis.\n\nPackages of chatbots.\n\nUse-cases:\n\nRecommendation systems.\nSentiment analysis.\n\nBuilding chatbots.\n\nFigure 6: Pros and cons of using the NLTK framework.\n\nb. spaCy:\n\nspaCy is an open-source natural language processing Python library designed to be fast and\nproduction-ready. spaCy focuses on providing software for production usage.\n\nFeatures:\n\nTokenization.\nPart Of Speech tagging (POS).\nNamed Entity Recognition (NER).\n\nhttps://tip.instructure.com/courses/77182/pages/nlp-tools?module_item_id=9000531\n\n1/4\n\n\f6/15/26, 9:49 AM\n\nNLP Tools: CCS 311-CS33S1 - Natural Language Processing\n\nClassification.\n\nSentiment analysis.\n\nDependency parsing.\n\nWord vectors.\n\nUse-cases:\n\nAutocomplete and autocorrect.\n\nAnalyzing reviews.\n\nSummarization.\n\nFigure 7: Pros and cons of the spaCy framework.\n\nc. Gensim:\n\nGensim is an NLP Python framework generally used in topic modeling and similarity detection. It is\nnot a general-purpose NLP library, but it handles tasks assigned to it very well.\n\nFeatures:\n\nLatent semantic analysis.\nNon-negative matrix factorization.\nTF-IDF.\n\nUse-cases:\n\nConverting documents to vectors.\nFinding text similarity.\nText summarization.\n\nhttps://tip.instructure.com/courses/77182/pages/nlp-tools?module_item_id=9000531\n\n2/4\n\n\f6/15/26, 9:49 AM\n\nNLP Tools: CCS 311-CS33S1 - Natural Language Processing\n\nFigure 8: Pros and cons of the Gensim framework.\n\nd. Pattern:\n\nPattern is an NLP Python framework with straightforward syntax. It’s a powerful tool for scientific and\n\nnon-scientific tasks. It is highly valuable to students.\n\nFeatures:\n\nTokenization.\n\nPart of Speech tagging.\n\nNamed entity recognition.\n\nParsing.\n\nSentiment analysis.\n\nUse-cases:\n\nSpelling correction.\n\nSearch engine optimization.\nSentiment analysis.\n\nFigure 9: Pros and cons of the Pattern framework.\n\ne. TextBlob:\n\nTextBlob is a Python library designed for processing textual data.\n\nFeatures:\n\nPart-of-Speech tagging.\n\nNoun phrase extraction.\nSentiment analysis.\n\nClassification.\n\nLanguage translation.\nParsing.\n\nWordnet integration.\n\nUse-cases:\n\nhttps://tip.instructure.com/courses/77182/pages/nlp-tools?module_item_id=9000531\n\n3/4\n\n\f6/15/26, 9:49 AM\n\nNLP Tools: CCS 311-CS33S1 - Natural Language Processing\n\nSentiment Analysis.\nSpelling Correction.\n\nTranslation and Language Detection.\n\nFigure 10: Pros and cons of the TextBlob library.\n\nFor the next lesson, we are going to focus more on the NLTK library.\n\nhttps://tip.instructure.com/courses/77182/pages/nlp-tools?module_item_id=9000531\n\n4/4\n\n---"
    },
    {
      "id": "combined-7",
      "source": "combinedNLP.md",
      "title": "NLTK_ CCS 311-CS33S1 - Natural Language Processing.pdf",
      "body": "6/15/26, 9:49 AM\n\nNLTK: CCS 311-CS33S1 - Natural Language Processing\n\nNLTK\n\nFor this Laboratory, we are going to focus more on the NLTK library. Let’s dig deeper into natural\n\nlanguage processing by making some examples.\n\nExploring Features of NLTK:\n\na. Open the text file for processing:\n\nFirst, we are going to open and read the file which we want to analyze.\n\nFigure 11: Small code snippet to open and read the text file and analyze it.\n\nFigure 12: Text string file.\n\nNext, notice that the data type of the text file read is a String. The number of characters in our text\nfile is 675.\n\nb. Import required libraries:\n\nhttps://tip.instructure.com/courses/77182/pages/nltk?module_item_id=9000532\n\n1/8\n\n\f6/15/26, 9:49 AM\n\nNLTK: CCS 311-CS33S1 - Natural Language Processing\n\nFor various data processing cases in NLP, we need to import some libraries. In this case, we are\n\ngoing to use NLTK for Natural Language Processing. We will use it to perform various operations on\n\nthe text.\n\nFigure 13: Importing the required libraries.\n\nc. Sentence tokenizing:\n\nBy tokenizing the text with  sent_tokenize( ) , we can get the text as sentences.\n\nFigure 14: Using sent_tokenize( ) to tokenize the text as sentences.\n\nFigure 15: Text sample data.\n\nIn the example above, we can see the entire text of our data is represented as sentences and also\nnotice that the total number of sentences here is 9.\n\nd. Word tokenizing:\n\nBy tokenizing the text with  word_tokenize( ) , we can get the text as words.\n\nhttps://tip.instructure.com/courses/77182/pages/nltk?module_item_id=9000532\n\n2/8\n\n\f6/15/26, 9:49 AM\n\nNLTK: CCS 311-CS33S1 - Natural Language Processing\n\nFigure 16: Using word_tokenize() to tokenize the text as words.\n\nFigure 17: Text sample data.\n\nNext, we can see the entire text of our data is represented as words and also notice that the total\n\nnumber of words here is 144.\n\ne. Find the frequency distribution:\n\nLet’s find out the frequency of words in our text.\n\nFigure 18: Using FreqDist() to find the frequency of words in our sample text.\n\nhttps://tip.instructure.com/courses/77182/pages/nltk?module_item_id=9000532\n\n3/8\n\n\f6/15/26, 9:49 AM\n\nNLTK: CCS 311-CS33S1 - Natural Language Processing\n\nFigure 19: Printing the ten most common words from the sample text.\n\nNotice that the most used words are punctuation marks and stopwords. We will have to remove such\n\nwords to analyze the actual text.\n\nf. Plot the frequency graph:\n\nLet’s plot a graph to visualize the word distribution in our text.\n\nFigure 20: Plotting a graph to visualize the text distribution.\n\nIn the graph above, notice that a period “.” is used nine times in our text. Analytically speaking,\n\npunctuation marks are not that important for natural language processing. Therefore, in the next step,\nwe will be removing such punctuation marks.\n\ng. Remove punctuation marks:\n\nhttps://tip.instructure.com/courses/77182/pages/nltk?module_item_id=9000532\n\n4/8\n\n\f6/15/26, 9:49 AM\n\nNLTK: CCS 311-CS33S1 - Natural Language Processing\n\nNext, we are going to remove the punctuation marks as they are not very useful for us. We are going\nto use  isalpha( )  method to separate the punctuation marks from the actual text. Also, we are going\n\nto make a new list called  words_no_punc , which will store the words in lower case but exclude the\n\npunctuation marks.\n\nFigure 21: Using the isalpha() method to separate the punctuation marks, along with\n\ncreating a list under words_no_punc to separate words with no punctuation marks.\n\nFigure 22: Text sample data.\n\nAs shown above, all the punctuation marks from our text are excluded. These can also cross-check\n\nwith the number of words.\n\nh. Plotting graph without punctuation marks:\n\nhttps://tip.instructure.com/courses/77182/pages/nltk?module_item_id=9000532\n\n5/8\n\n\f6/15/26, 9:49 AM\n\nNLTK: CCS 311-CS33S1 - Natural Language Processing\n\nFigure 23: Printing the ten most common words from the sample text.\n\nFigure 24: Plotting the graph without punctuation marks.\n\nNotice that we still have many words that are not very useful in the analysis of our text file sample,\nsuch as “and,” “but,” “so,” and others. Next, we need to remove coordinating conjunctions.\n\ni. List of stopwords:\n\nhttps://tip.instructure.com/courses/77182/pages/nltk?module_item_id=9000532\n\n6/8\n\n\f6/15/26, 9:49 AM\n\nNLTK: CCS 311-CS33S1 - Natural Language Processing\n\nFigure 25: Importing the list of stopwords.\n\nFigure 26: Text sample data.\n\nj. Removing stopwords:\n\nFigure 27: Cleaning the text sample data.\n\nFigure 28: Cleaned data.\n\nk. Final frequency distribution:\n\nhttps://tip.instructure.com/courses/77182/pages/nltk?module_item_id=9000532\n\n7/8\n\n\f6/15/26, 9:49 AM\n\nNLTK: CCS 311-CS33S1 - Natural Language Processing\n\nFigure 29: Displaying the final frequency distribution of the most common words found.\n\nFigure 30: Visualization of the most common words found in the group.\n\nAs shown above, the final graph has many useful words that help us understand what our sample\ndata is about, showing how essential it is to perform data cleaning on NLP.\n\nhttps://tip.instructure.com/courses/77182/pages/nltk?module_item_id=9000532\n\n8/8\n\n---"
    },
    {
      "id": "combined-8",
      "source": "combinedNLP.md",
      "title": "Sentiment Analysis using NLTK - GeeksforGeeks.pdf",
      "body": "6/15/26, 9:50 AM Sentiment Analysis using NLTK - GeeksforGeeks\nCourses\nSearch... Tutorials Sign In\nInterview Prep\nraries Phases Text Preprosessing Tokenization Lemmatization Word Embeddings Projects Ideas Interview Question NLP Quiz NLP Pip\nSentiment Analysis using NLTK\nLast Updated : 2 Mar, 2026\nSentiment Analysis using NLTK involves analyzing text data to determine whether the expressed\nopinion is positive, negative or neutral. NLTK provides essential tools for text preprocessing,\ntokenization, and sentiment scoring, making it a popular choice for basic NLP sentiment classification\ntasks.\nSentiment Analysis\nPerforms text preprocessing like tokenization and stop word removal\n‐\nUses sentiment lexicons such as VADER for polarity scoring\nCommonly applied in reviews, social media analysis, and feedback systems\nImplementing Sentimental Analysis using NLTK\nIn this section, we are going to perform sentiment analysis with NLTK using Twitter samples dataset\nusing the following steps:\nStep 1: Installing NLTK\nWe need to install NLTK and support packages for our model.\n!pip install nltk scikit-learn matplotlib seaborn\nNLTK packages:\nimport nltk\nnltk.download('punkt', force=True)\nnltk.download('stopwords', force=True)\nnltk.download('wordnet', force=True)\nnltk.download('vader_lexicon', force=True)\nhttps://www.geeksforgeeks.org/nlp/sentiment-analysis-using-nltk/ 1/9\n\n6/15/26, 9:50 AM Sentiment Analysis using NLTK - GeeksforGeeks\nnltk.download('averaged_perceptron_tagger', force=True)\nnltk.download('punkt_tab', force=True)\nStep 2: Loading and Preprocessing Data\nThe sample documents can be downloaded from here.\nFor sentiment analysis:\nLoads positive and negative sentence lists from JSON files using Python’s json.load() for structured\naccess.\nCombines and shuffles data for randomized training and testing splits, preventing bias in model\ntraining.\nimport json\nimport random\nwith open('positive_data.json', 'r') as f:\npositive_data = json.load(f)\nwith open('negative_data.json', 'r') as f:\nnegative_data = json.load(f)\ndata = positive_data + negative_data\nrandom.shuffle(data)\nprint(f\"Total samples loaded: {len(data)}\")\nOutput:\nTotal samples loaded: 196\nStep 3: Explore Data Analysis (EDA)\nQuick look at data distribution:\nUses pandas to visualize and count label distribution for data balance.\nDisplays sample entries to inspect text format and sentiment labeling.\nimport pandas as pd\ndf = pd.DataFrame(data)\nprint(df['label'].value_counts())\ndf.head()\nOutput:\nhttps://www.geeksforgeeks.org/nlp/sentiment-analysis-using-nltk/ 2/9\n\n6/15/26, 9:50 AM Sentiment Analysis using NLTK - GeeksforGeeks\nEDA\nStep 4: Text Preprocessing Pipeline\nDefines a function to tokenize sentences into words with word_tokenize.\nConverts words to lowercase, removes stop words and punctuation for noise reduction.\nLemmatizes tokens using WordNetLemmatizer to reduce inflectional forms to base words.\nApplies preprocessing to all sentences, producing cleaned text for feature extraction.\nfrom nltk.tokenize import word_tokenize\nfrom nltk.corpus import stopwords\nfrom nltk.stem import WordNetLemmatizer\nimport string\nstop_words = set(stopwords.words('english'))\nlemmatizer = WordNetLemmatizer()\ndef preprocess_text(text):\ntokens = word_tokenize(text)\nfiltered_tokens = [w.lower() for w in tokens if w.isalpha()\nand w.lower() not in stop_words]\nlemmas = [lemmatizer.lemmatize(token) for token in filtered_tokens]\nreturn ' '.join(lemmas)\ndf['processed_text'] = df['sentence'].apply(preprocess_text)\nprint(df[['sentence', 'processed_text']].head())\nOutput:\nhttps://www.geeksforgeeks.org/nlp/sentiment-analysis-using-nltk/ 3/9\n\n6/15/26, 9:50 AM Sentiment Analysis using NLTK - GeeksforGeeks\nSentences\nStep 5: Feature Extraction\nTransforms processed text into numerical vectors using CountVectorizer creating a word occurrence\nmatrix also known as Bag of Words.\nMaps sentiment labels to binary values (positive = 1, negative = 0) for model compatibility.\nOutputs matrix shape for verifying feature dimensionality.\nfrom sklearn.feature_extraction.text import CountVectorizer\nvectorizer = CountVectorizer()\nX = vectorizer.fit_transform(df['processed_text'])\ny = df['label'].map({'positive': 1, 'negative': 0}).values\nprint(f\"Feature matrix shape: {X.shape}\")\nOutput:\nFeature matrix shape: (196, 347)\nStep 6: Train-Test Split\nWe will:\nSplits features and labels into training and test sets with train_test_split, preserving class\nproportions (stratify).\nEnables objective model evaluation.\nfrom sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(\nX, y, test_size=0.2, random_state=42, stratify=y\n)\nStep 7: Model Training\nUse Multinomial Naive Bayes:\nTrains a MultinomialNB classifier, which is efficient for word frequency-based text data.\nFits the model on training data to learn text-sentiment relationships.\nhttps://www.geeksforgeeks.org/nlp/sentiment-analysis-using-nltk/ 4/9\n\n6/15/26, 9:50 AM Sentiment Analysis using NLTK - GeeksforGeeks\nfrom sklearn.naive_bayes import MultinomialNB\nmodel = MultinomialNB()\nmodel.fit(X_train, y_train)\nOutput:\nModel\nStep 8: Model Evaluation\nPredicts sentiments on the test set and computes accuracy score.\nPrints classification report detailing precision, recall and F1-score for each class.\nGenerates confusion matrix to visualize prediction correctness and misclassifications.\nfrom sklearn.metrics import accuracy_score, classification_report, confusion_matrix\ny_pred = model.predict(X_test)\nprint(\"Accuracy:\", accuracy_score(y_test, y_pred))\nprint(\"Classification Report:\\n\", classification_report(y_test, y_pred))\ncm = confusion_matrix(y_test, y_pred)\nprint(\"Confusion Matrix:\\n\", cm)\nOutput:\nResults\nStep 9: Visualization of Confusion Matrix\nWe will visualize the confusion matrix:\nUse matplotlib and seaborn to plot a heatmap for the confusion matrix.\nVisualizes true vs predicted labels for diagnostic insights.\nhttps://www.geeksforgeeks.org/nlp/sentiment-analysis-using-nltk/ 5/9\n\n6/15/26, 9:50 AM Sentiment Analysis using NLTK - GeeksforGeeks\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nplt.figure(figsize=(6, 4))\nsns.heatmap(cm, annot=True, fmt='d', cmap='Blues', xticklabels=[\n'Negative', 'Positive'], yticklabels=['Negative', 'Positive'])\nplt.xlabel(\"Predicted Label\")\nplt.ylabel(\"True Label\")\nplt.title(\"Confusion Matrix\")\nplt.show()\nOutput:\nConfusion Matrix\nStep 10: Use NLTK’s VADER Sentiment Analyzer (Lexicon-based)\nHere:\nInstantiates SentimentIntensityAnalyzer to compute sentiment polarity.\nDefines a function returning 'positive', 'negative', or 'neutral' based on the compound score.\nApplies VADER to example and dataset sentences to compare lexicon-based vs ML-based\napproaches.\nfrom nltk.sentiment import SentimentIntensityAnalyzer\nsia = SentimentIntensityAnalyzer()\ndef get_vader_sentiment(text):\nscores = sia.polarity_scores(text)\ncompound = scores['compound']\nif compound >= 0.05:\nreturn 'positive' Loading Playground...\nelif compound <= -0.05:\nreturn 'negative'\nelse:\nreturn 'neutral'\nsample_text = \"I love this product! It's amazing.\"\nprint(get_vader_sentiment(sample_text))\ndf['vader_sentiment'] = df['sentence'].apply(get_vader_sentiment)\nprint(df[['sentence', 'vader_sentiment']].head())\nhttps://www.geeksforgeeks.org/nlp/sentiment-analysis-using-nltk/ 6/9\n\n6/15/26, 9:50 AM Sentiment Analysis using NLTK - GeeksforGeeks\nOutput:\nPositive\nStep 11: Compare VADER and ML Model Predictions\nMaps VADER sentiment outputs to binary for accuracy comparison against labels.\nCalculates and prints VADER-based accuracy for benchmark evaluation.\nfrom sklearn.metrics import accuracy_score\ndf['vader_sentiment'] = df['sentence'].apply(get_vader_sentiment)\nvader_labels = df['vader_sentiment'].map(\n{'positive': 1, 'negative': 0, 'neutral': -1})\nvalid_indices = vader_labels != -1\nprint(\"VADER Sentiment Accuracy compared to labels:\")\nprint(accuracy_score(y[valid_indices], vader_labels[valid_indices]))\nOutput:\nVADER Sentiment Accuracy compared to labels:\n0.9548387096774194\nStep 12: Predict Results on New Sentences\nWe will predict the results of more sentences using the model,\nPreprocesses new input sentences and predicts sentiment using the trained model.\nDemonstrates real-world use for unseen text.\ndef predict_sentiment(text):\nprocessed = preprocess_text(text)\nvectorized = vectorizer.transform([processed])\npred = model.predict(vectorized)[0]\nreturn 'positive' if pred == 1 else 'negative'\ntest_sentences = [\n\"This is an amazing product with great quality.\",\n\"I did not like the service at all, very poor.\"\n]\nfor text in test_sentences:\nprint(f\"Sentence: {text} => Sentiment: {predict_sentiment(text)}\")\nOutput:\nSentence: This is an amazing product with great quality.\n=> Sentiment: positive\nSentence: I did not like the service at all, very poor.\n=> Sentiment: negative\nAs we can see the model was able to predict whether it was positive or negative emotion.\nStep 13: Save the Model and Vectorizer\nhttps://www.geeksforgeeks.org/nlp/sentiment-analysis-using-nltk/ 7/9\n\n6/15/26, 9:50 AM Sentiment Analysis using NLTK - GeeksforGeeks\nHere:\nSerializes the trained model and vectorizer with joblib.dump, enabling future predictions without\nretraining.\nFacilitates deployment and reproducibility.\nimport joblib\njoblib.dump(model, 'sentiment_nb_model.joblib')\njoblib.dump(vectorizer, 'count_vectorizer.joblib')\nOutput:\n['count_vectorizer.joblib']\n| Comment | T thilaga… |     |     |     |     |     |\n| ------- | ---------- | --- | --- | --- | --- | --- |\n1\nArticle Tags:\n|     | Blogathon | NLP AI-ML-DS Python-nltk | +2 More |     |     |     |\n| --- | --------- | ------------------------ | ------- | --- | --- | --- |\nExplore\nIntroduction to NLP\nLibraries for NLP\nText Normalization in NLP\nText Representation and Embedding Techniques\nNLP Deep Learning Techniques\nNLP Projects and Practice\nCourses\n|                                     |     | Company  | Explore Tutorials | Courses     | Videos | Preparation |\n| ----------------------------------- | --- | -------- | ----------------- | ----------- | ------ | ----------- |\n|                                     |     | About Us | POTD Programming  | ML and Data | DSA    | Corner      |\n|                                     |     | Legal    | Job-A- Languages  | Science     | Python |             |\n| Corporate & Communications Address: |     |          |                   |             |        | Interview   |\n|                                     |     | Privacy  | Thon DSA          | DSA and     | Java   | Corner      |\nA-143, 6th Floor, Sovereign Corporate\nTower,  Sector-  136,  Noida,  Uttar Policy Blogs Web Placements C++ Aptitude\nPradesh (201305)\n|     |     | Contact Us | Nation Technology | Web         | Web         | Puzzles |\n| --- | --- | ---------- | ----------------- | ----------- | ----------- | ------- |\n|     |     | Advertise  | Skill Up AI, ML & | Development | Development | GfG 160 |\nRegistered Address:\n|                 |              | with us | Data Science | Programming | Data Science | System Design |\n| --------------- | ------------ | ------- | ------------ | ----------- | ------------ | ------------- |\n| K  061,  Tower  | K,  Gulshan  | Vivante |              |             |              |               |\n|                 |              | GFG     | DevOps       | Languages   | CS Subjects  |               |\nApartment, Sector 137, Noida, Gautam\nCorporate CS Core DevOps &\nBuddh Nagar, Uttar Pradesh, 201305\nSolution Subjects Cloud\nInterview GATE\nPreparation\nhttps://www.geeksforgeeks.org/nlp/sentiment-analysis-using-nltk/ 8/9\n\n6/15/26, 9:50 AM Sentiment Analysis using NLTK - GeeksforGeeks\n| Campus   | Software and | Trending     |\n| -------- | ------------ | ------------ |\n| Training | Tools        | Technologies |\nProgram\n@GeeksforGeeks, Sanchhaya Education Private Limited,All rights reserved\nhttps://www.geeksforgeeks.org/nlp/sentiment-analysis-using-nltk/ 9/9\n\n---"
    },
    {
      "id": "combined-9",
      "source": "combinedNLP.md",
      "title": "Sentiment Analysis.pptx",
      "body": "# Sentiment Analysis and Opinion Mining\n\n# RECAP: WSD and NER in NLP\nWSD – Word Sense Disambiguation\nthe task of identifying which sense (meaning) of a word is used in a given context.\n\nExample:\nThe virus spread rapidly, causing fever and cough among the population.\nThe computer was infected with a virus that deleted important files.\n\n# RECAP: WSD and NER in NLP\nExample:\nThe virus spread rapidly, causing fever and cough among the population.\nThe computer was infected with a virus that deleted important files.\nThe word “virus” is ambiguous.\nWSD models disambiguate by analyzing surrounding words:\n| Context Word | Likely Sense |\n| --- | --- |\n| “fever”, “cough”, “spread”, “infection” | Biological virus |\n| “computer”, “files”, “infected”, “program” | Malware/Computer virus |\n\n# RECAP: WSD and NER in NLP\nWSD – Word Sense Disambiguation\nCommon Approaches:\nDictionary-based (e.g., Lesk algorithm)\nSupervised Learning (requires sense-annotated corpora)\nUnsupervised & Knowledge-based (e.g., WordNet, clustering methods)\nContextual embeddings (e.g., BERT can infer sense from context)\n\n# RECAP: WSD and NER in NLP\nNER – Named Entity Recognition\nthe process of identifying and classifying named entities in text into predefined categories like:\nPerson (PER)\nLocation (LOC)\nOrganization (ORG)\nDate/Time, Money, Percent, etc.\n\n# RECAP: WSD and NER in NLP\nNER – Named Entity Recognition\nExample:\nFerdinand E. Marcos was born in Ilocos Norte and served as President of the Philippines.\n\nNER Output:\n“Ferdinand E. Marcos” → PERSON\n“Ilocos Norte” → LOCATION\n“Philippines” → ORGANIZATION (sometimes LOCATION, depending on the system)\n*** How about the word “President”????\n\n# RECAP: WSD and NER in NLP\nNER – Named Entity Recognition\n\nCommon Tools and Approaches:\nspaCy, NLTK, StanfordNER\nMachine Learning: CRF, BiLSTM\nTransformer-based models: BERT, RoBERTa, spaCy’s en_core_web_trf\n\n# RECAP: WSD and NER in NLP\nKey Differences:\n\n| Feature | WSD | NER |\n| --- | --- | --- |\n| Focus | Meaning of ambiguous words | Detection of named entities |\n| Input | Ambiguous common words | Proper nouns, names, temporal units |\n| Output | Word sense (semantic) | Entity label (syntactic/semantic) |\n| Dependency | Context-sensitive | Context + lexical pattern |\n\n# Sentiment Analysis & Opinion Mining\nSentiment Analysis:\nThe process of determining the emotional tone behind a body of text.\nAlso known as opinion mining.\n\nOpinion Mining:\nThe extraction and classification of opinions expressed in text, particularly to determine the writer's attitude.\n\n# Sentiment Analysis & Opinion Mining\nImportance:\nplays a crucial role in understanding public opinion, customer satisfaction, and emotional responses across various domains.\nenables businesses, governments, and organizations to make data-driven decisions based on how people feel and what they express in text.\nby automating the analysis of subjective information, sentiment analysis saves time, reduces costs, and provides valuable insights for improving products, services, and strategies.\n\n# Sentiment Analysis & Opinion Mining\nApplications:\nProduct Reviews\nCustomer Feedback:\nProduct Reviews\nBrand Monitoring\nPolitical Opinion Analysis\netc.\n\n# Sentiment Analysis & Opinion Mining\nApplications:\n\nProduct Reviews\none of the richest sources for sentiment analysis because they contain direct feedback from users.\nused to understand customer satisfaction, discover product flaws, and guide product development.\nExample:\n\"The battery life is amazing but the camera quality is poor.\"\n→ Aspect-based sentiment can extract positive sentiment for \"battery\" and negative sentiment for \"camera\".\n\n# Sentiment Analysis & Opinion Mining\nApplications:\n\nCustomer Feedback\nHelps organizations identify pain points in services or products.\nExample:\n\"The delivery was delayed and no one responded to my inquiry.\"\n→  Negative sentiment indicating customer dissatisfaction.\n\n# Sentiment Analysis & Opinion Mining\nTypes of Sentiment Analysis:\nFine-Grained (e.g., very positive, positive, neutral, negative, very negative)\nAspect-Based (target-specific sentiment)\nEmotion Detection (e.g., joy, anger, sadness)\nMultilingual Sentiment Analysis\n\n# Sentiment Analysis & Opinion Mining\nTypes of Sentiment Analysis:\n1. Fine-Grained Sentiment Analysis\nCategorizes sentiment into a more nuanced scale rather than just positive, negative, or neutral.\nCommon levels: very positive, positive, neutral, negative, very negative.\nExample:\nA 5-star product review system can be mapped to fine-grained sentiment where:\n5 stars → Very Positive\n4 stars → Positive\n3 stars → Neutral\n2 stars → Negative\n1 star → Very Negative\nUseful for detailed opinion mining and scoring.\n\n# Sentiment Analysis & Opinion Mining\nTypes of Sentiment Analysis:\n2. Aspect-Based Sentiment Analysis (ABSA)\nBreaks down sentiment analysis to the level of individual aspects or features of a product or service.\nExample:\nThe screen resolution is amazing, but the battery life is disappointing.\n\"screen resolution\" → Positive\n\"battery life\" \t    → Negative\nABSA allows businesses to know exactly which parts of a product are liked or disliked.\nOften used in customer review platforms and e-commerce.\n\n# Sentiment Analysis & Opinion Mining\nTypes of Sentiment Analysis:\n3. Emotion Detection\nGoes beyond polarity to detect specific human emotions expressed in text such as joy, sadness, anger, fear, surprise, etc.\nUseful in applications like mental health monitoring, chatbot interaction, and entertainment feedback.\nExample:\n“I’m absolutely thrilled with the service!” → Joy.\nModels may use emotion lexicons (emoticons) or deep learning with emotion-tagged datasets.\n\n# Sentiment Analysis & Opinion Mining\nTypes of Sentiment Analysis:\n4. Multilingual Sentiment Analysis\nExtends sentiment analysis to texts written in different languages.\nImportant for global companies dealing with customer feedback in multiple regions.\nTechniques include using machine translation, multilingual embeddings, or pre-trained multilingual models like mBERT or XLM-R.\nExample: “Ang serbisyo ay excellent.” (Taglish: “The service is excellent.”) → Positive sentiment\n\n# Sentiment Analysis & Opinion Mining\nTechniques:\n4. Multilingual Sentiment Analysis\nExtends sentiment analysis to texts written in different languages.\nImportant for global companies dealing with customer feedback in multiple regions.\nTechniques include using machine translation, multilingual embeddings, or pre-trained multilingual models like mBERT or XLM-R.\nExample: “Ang serbisyo ay excellent.” (Taglish: “The service is excellent.”) → Positive sentiment\n\n# Approaches for Sentiment Analysis\n\n[image omitted from source notes]\n\n# Approaches for Sentiment Analysis\n1.  Lexicon-Based Methods\nRelies on sentiment lexicons like VADER, SentiWordNet\nPros:\nEasy to implement, interpretable\nCons:\nLess accurate on complex texts, sarcasm, etc.\n\n# Approaches for Sentiment Analysis\n2.  Machine Learning Methods\nAlgorithms: Naive Bayes, Logistic Regression, SVM\nFeatures: Bag of Words, TF-IDF, Word Embeddings (Word2Vec, GloVe)\n3.   Deep Learning Methods\nLSTM, GRU, CNN for NLP\nTransformer-based: BERT, RoBERTa, DistilBERT\n\n# Basic Steps of SA on Social Media\n\n[image omitted from source notes]\n\n---"
    },
    {
      "id": "combined-10",
      "source": "combinedNLP.md",
      "title": "Smoothing Techniques in NLP.pptx",
      "body": "# Smoothing Techniques in NLP\n\n# RECAP: N-gram Language Models\na probabilistic language model that predicts the next word in a sequence based on the previous 𝑁−1 words.\n\nLimitation:\nSuffers from data sparsity — many possible word combinations never appear in training data, resulting in zero probabilities.\n\n# RECAP: Large Language Models\nmodels like GPT, BERT, and T5 trained on massive corpora using deep learning techniques.\nthey capture contextual semantics, long-range dependencies, and world knowledge.\nwhile N-grams rely on fixed context windows, LLMs use transformers and attention mechanisms for better performance.\n\n# Smoothing Techniques in NLP ***Handling Zero Probabilities in N-gram Models\na technique used to handle the zero probability problem in probabilistic language models (like N-gram models).\nit adjusts the estimated probabilities to assign non-zero probabilities to unseen word combinations.\n\n# The Need for Smoothing\na technique used to handle the zero probability problem in probabilistic language models (like N-gram models).\nit adjusts the estimated probabilities to assign non-zero probabilities to unseen word combinations.\n\n# The Need for Smoothing\nWithout smoothing:\nAny unseen N-gram (e.g., “the elephant dances\") gets P = 0.\nThis breaks applications like speech recognition, autocomplete, and machine translation.\n\n# Common Smoothing Techniques\nAdditive Smoothing (Laplace Smoothing)\nAdds a small constant (usually 1) to all counts:\n\nWhere V = vocabulary size.\n\nPros: Simple, avoids zero probability.\nCons: Not very accurate, overestimates unseen events.\n\n[image omitted from source notes]\n\n# Common Smoothing Techniques\nExample: a model saw:\n\nWithout smoothing:\nP(\"elephant\" | \"the\") = 0\n| Bigram | Count |\n| --- | --- |\n| \"the dog\" | 3 |\n| \"the cat\" | 2 |\n| \"the elephant\" | 0 ← never appeared |\n\n# Common Smoothing Techniques\nWith add-one smoothing:\nAdd 1 to all:\n\"the dog\" = 3 + 1 = 4\n\"the cat\" = 2 + 1 = 3\n\"the elephant\" = 0 + 1 = 1\nTotal = 4 + 3 + 1 = 8\nSo now:\nP(\"elephant\" | \"the\") = 1/8\nIt prevents zero. But it also lowers the score for common words a bit.\n\n# Common Smoothing Techniques\n2.  Add-k Smoothing\nA generalized version of Laplace:\n\nk can be any small value (e.g., 0.1), not necessarily 1.\n\n[image omitted from source notes]\n\n# Common Smoothing Techniques\n2.  Add-k Smoothing\nA generalized version of Laplace:\n\nSame idea as Add-One, but you add a smaller number (like 0.1) instead of 1 to avoid over-adjusting.\nk can be any small value (e.g., 0.1), not necessarily 1.\n\n[image omitted from source notes]\n\n# Common Smoothing Techniques\n3. Good-Turing Smoothing\nAdjusts the count of seen events based on how often rare events occur.\nRedistributes probability mass from high-frequency to low- or zero-frequency events.\nMore accurate than Laplace, especially in sparse datasets.\n\n# Common Smoothing Techniques\n3. Good-Turing Smoothing\nAdjusts probabilities by looking at how often things occur once, twice, etc.\nIt gives some of the probability mass of frequent events to rare or unseen ones..\n\n# Common Smoothing Techniques\n4. Kneser-Ney Smoothing\nA more advanced method used in real-world applications.\nConsiders the number of unique contexts a word appears in, not just frequency.\nWidely used in state-of-the-art speech recognition systems.\n\n# Common Smoothing Techniques\n4. Kneser-Ney Smoothing\nUnlike other smoothing methods, Kneser-Ney doesn't just care about how often a word occurs — it also looks at how many different contexts the word appears in..\n\n# Common Smoothing Techniques\n4. Kneser-Ney Smoothing\n\nExample Scenario:\nLet's say we have the following 5 sentences in a corpus:\nHe sat on the chair.\nShe sat on the floor.\nThey sat on the bench.\nHe lay on the floor.\nThe book is on the table.\n\n   Kneser-Ney Intuition\nIf a word like “floor” appears after many different contexts (e.g., “on the”, “in the”, “under the”), it's probably a more general and useful word.\nWords that only appear in one context (like “chair”) get lower probability in Kneser-Ney.\n\n# Common Smoothing Techniques\n5. Backoff\nBackoff: Use lower-order N-grams when higher-order ones have zero counts.\n\nIf a trigram (3-word combo) like “the big elephant” is not found, the model backs off to a bigram like “big elephant”. If still not found, it backs off to a unigram (“elephant”).\n“Use what you know if you don’t know everything.”\n\n# Common Smoothing Techniques\n6. Interpolation\nInstead of choosing between trigram, bigram, or unigram, interpolation blends them together using weights.\n\nExample:\nUse a weighted average of unigram, bigram, and trigram probabilities.\n\n[image omitted from source notes]\n\n---"
    },
    {
      "id": "combined-11",
      "source": "combinedNLP.md",
      "title": "WSD and NER.pptx",
      "body": "# Word Sense Disambiguation (WSD) and Named Entity Recognition (NER)\n\n# RECAP: HMM & and Word Embeddings\n1.  What Is an HMM?\nA statistical model where the system being modeled is assumed to be a Markov process with hidden states.\nCommonly used in sequence labeling tasks like Part-of-Speech tagging and Named Entity Recognition (NER).\n\n# RECAP: Hidden Markov Model\nKey Concepts:\nStates:\nHidden labels (e.g., Noun, Verb, B-PER, I-ORG, etc.)\nObservations:\nActual words in a sentence.\nTransition Probabilities:\nLikelihood of going from one state to another.\nEmission Probabilities:\nLikelihood of a word being emitted by a state.\n\n# RECAP: Hidden Markov Model\nSample Visual Representation:\n\n[image omitted from source notes]\n\n# RECAP: Hidden Markov Model\nWhy HMM in NLP?\nModels the sequence nature of language.\nBalances contextual flow using probabilities.\nSuitable for tasks requiring context-based decisions.\n\n# RECAP: Hidden Markov Model\nSimple Formula:\nTo find the most probable tag sequence:\n\n argmax P(states | observations)\n\n Example:   “He eats fish”\nobservations = the actual sentence (\"He eats fish\")\nstates = the possible tags for those words (PRON, VERB, NOUN)\nP(states | observations) = probability that a certain tag sequence generated this sentence\nargmax = choose the tag sequence that has the highest probability\n\n# RECAP: Hidden Markov Model\nSimple Formula:\nTo find the most probable tag sequence:\n\n argmax P(states | observations)\n\n Use Viterbi Algorithm for decoding.\n\n# RECAP: Hidden Markov Model\nExample (POS Tagging):\n\n[image omitted from source notes]\n\n# RECAP: Word Embeddings\n2. What Are Word Embeddings?\nVector representations of words in a continuous vector space, capturing semantic similarity.\nUnlike one-hot encoding, embeddings preserve relationships (e.g., king - man + woman ≈ queen).\n\n# RECAP: Word Embeddings\n2.1  Word2Vec\nCreated by Google (2013).\nTwo architectures:\nCBOW (Continuous Bag of Words): Predicts a word from context.\nSkip-gram: Predicts context from a word.\n\n*** context - the surrounding words or sentence where the word appears.\n- helps us understand the meaning of a word\n\n# RECAP: Word Embeddings\n2.1  Word2Vec\nExample (Using Gensim):\n\n[image omitted from source notes]\n\n# RECAP: Word Embeddings\n2.2  GloVe (Global Vectors)\nDeveloped by Stanford.\nUses global word-word co-occurrence matrix.\nTrained on massive corpora like Wikipedia and Gigaword.\n\n# RECAP: Word Embeddings\n2.2  Difference from Word2Vec:\nWord2Vec is local (context window).\nGloVe is global (co-occurrence stats across corpus).\n\n# RECAP: Word Embeddings\n2.1  GloVe\n\t Example (Using Gensim):\n\n[image omitted from source notes]\n\n# RECAP: Word Embeddings\nWhy Are Word Embeddings Useful?\nProvide numerical inputs for ML/DL models.\nCapture semantic meaning and relationships.\nImprove performance in tasks like:\nSentiment analysis\nTranslation\nWSD & NER\n\n# Word Sense Disambiguation (WSD)\n3.1 Word Sense Disambiguation\nThe process of determining which sense (meaning) of a word is used in a sentence when the word has multiple meanings.\n\nExample:\n\"I went to the bank to deposit money.\"\n\"The river bank was flooded.\"\n\n# Word Sense Disambiguation (WSD)\n3.1 Why WSD is Important?\nEnhances machine understanding of language.\nImproves machine translation, question answering, and summarization.\n\n# Word Sense Disambiguation (WSD)\n3.1 Types of Approaches to WSD:\na. Knowledge-based Methods\nUse dictionaries (e.g., WordNet), thesauri, or semantic networks.\nLesk Algorithm: Measures overlap between glosses.\n\n# Word Sense Disambiguation (WSD)\n3.1 Types of Approaches to WSD:\na. Knowledge-based Methods\n    Example:\n\n[image omitted from source notes]\n\n# Word Sense Disambiguation (WSD)\n3.1 Types of Approaches to WSD:\nb. Supervised Methods\nUses labeled training data.\nFeatures: surrounding words, POS tags, collocations.\n\tc. Unsupervised Methods\nUses clustering or embeddings.\nGroups senses based on context similarity.\n\n# Word Sense Disambiguation (WSD)\n3.1 WSD Challenges:\nLack of annotated corpora.\nPolysemy is language- and domain-dependent.\n\n***  Polysemy refers to a single word having multiple related meanings.\nExample:\"charge\" can mean:\nTo accuse someone (law)\nTo power a device (tech)\nTo attack (military)\nA fee or price (finance)\n\n# Named Entity Recognition (NER)\n3.2 NER:\nIdentifies and classifies entities in text into predefined categories such as person names, organizations, locations, time expressions, quantities, etc..\n\n# Named Entity Recognition (NER)\n3.2 NER:\nExample:\n\"Apple Inc. was founded by Steve Jobs in California in 1976.\"\nEntities:\nApple Inc. → ORG\nSteve Jobs → PERSON\nCalifornia → LOCATION\n1976 → DATE\n\n# Named Entity Recognition (NER)\n3.2 Why NER is Important?\nInformation extraction\nText classification and summarization\nImproves search engine precision\n\n# Named Entity Recognition (NER)\n3.2 Types of Entities:\nNamed Entities (Person, Org, Location)\nTemporal (Date, Time)\nNumeric (Money, Percent)\nOthers: Product, Law, Event\n\n# Named Entity Recognition (NER)\n3.2 Methods of NER:\na. Rule-Based Systems\nPattern matching using regular expressions\nb. Statistical Models\nCRF (Conditional Random Fields)\nHMM (Hidden Markov Models)\nc. Deep Learning Models\nBiLSTM-CRF\nTransformer-based (BERT, RoBERTa)\n\n# Named Entity Recognition (NER)\n3.2  Hands-On NER Examples:\na. spaCy NER Example\n\n[image omitted from source notes]\n\n# Named Entity Recognition (NER)\n3.2  Hands-On NER Examples:\nb. NER with HuggingFace Transformers (BERT-based)\n\n[image omitted from source notes]\n\n# WSD and NER\n3.1 Real-World Use Cases\nSearch Engines:\nUnderstanding query intent (WSD) + fetching named entities.\nChatbots:\nIdentifying user entities and resolving ambiguous terms.\nNews Categorization:\nClassify articles using entities and correct word sense.\n\n# WSD and NER\n3.1 Evaluation Metrics\nFor NER:\nPrecision, Recall, F1-Score\nUse seqeval for evaluation in deep learning models.\nFor WSD:\nAccuracy (% of correctly disambiguated words)\n\n---"
    },
    {
      "id": "combined-12",
      "source": "combinedNLP.md",
      "title": "Week 3 - POS Tagging and Morphological Analysis.pptx",
      "body": "# POS Tagging, Morphological Analysis, and Related Concepts\n\n# RECAP: Common NLP Tasks\nCategories\nText Preprocessing Tasks\nclean and normalize raw text into a structured format\nLinguistic Analysis Tasks\nanalyze grammatical and structural aspects of language.\nSemantic and Higher-Level Tasks\naim to capture meaning, context, and real-world understanding\n\n# Common NLP Tasks\nText Preprocessing Tasks\n\nPurpose:\nTo clean, normalize, and structure raw text data into a format suitable for analysis or further NLP processing.\n\n# Common NLP Tasks\nText Preprocessing Tasks\n\nCommon Applications:\nTokenization: Breaking text into words or sentences (e.g., search engines, chatbot input processing).\nLowercasing/Normalization: Standardizing text (e.g., sentiment analysis).\nStopword Removal: Removing common words like \"the,\" \"is\" (e.g., document classification).\n\n# Common NLP Tasks\nText Preprocessing Tasks\n\nCommon Applications:\nStemming/Lemmatization: Reducing words to root form (e.g., keyword extraction).\nNoise Removal: Eliminating punctuation, special characters, or HTML tags (e.g., web data cleaning).\nSpelling Correction: Correcting typos (e.g., auto-correct systems)..\n\n# Common NLP Tasks\nLinguistic Analysis Tasks\n\nPurpose:\nTo understand the grammatical structure and linguistic elements of text.\n\n# Common NLP Tasks\nLinguistic Analysis Tasks\n\nCommon Applications:\nPart-of-Speech (POS) Tagging: Identifying word roles (e.g., for syntactic parsing or named entity recognition).\nNamed Entity Recognition (NER): Identifying names, places, dates (e.g., resume screening, news extraction).\nChunking/Shallow Parsing: Grouping words into meaningful phrases (e.g., question answering).\n\n# Common NLP Tasks\nLinguistic Analysis Tasks\n\nCommon Applications:\nDependency Parsing: Understanding syntactic dependencies (e.g., machine translation, grammar checkers).\nCoreference Resolution: Identifying when different words refer to the same entity (e.g., summarization).\n\n# Common NLP Tasks\nSemantic and Higher-Level Tasks\n\nPurpose:\nTo extract or infer deeper meaning, context, and intent from the text.\n\n# Common NLP Tasks\nSemantic and Higher-Level Tasks\n\nCommon Applications:\nSentiment Analysis: Detecting emotions / opinions (e.g., product reviews, social media monitoring).\nTopic Modeling: Discovering main themes (e.g., organizing news articles).\nText Summarization: Creating concise versions (e.g., news digests, executive summaries).\n\n# Common NLP Tasks\nSemantic and Higher-Level Tasks\n\nCommon Applications:\nMachine Translation: Translating between languages (e.g., Google Translate).\nQuestion Answering & Chatbots: Responding to queries (e.g., virtual assistants).\nText Classification: Categorizing text into predefined labels (e.g., spam detection, intent classification).\n\n# POS Tagging, Morphological Analysis, and Related Concepts\nIntended Learning Outcomes\nBy the end of this session, students should be able to:\nDefine and explain POS tagging and morphological analysis.\nDescribe the role of syntax and morphology in NLP.\nApply POS tagging using Python libraries.\nAnalyze words morphologically (e.g., root word, affixes).\nUnderstand and apply lemmatization and stemming techniques.\n\n# Introduction to POS Tagging\nIntroduction to Syntax and Morphology\nSyntax:\nSentence structure; how words relate grammatically.\nMorphology:\nWord structure; how words are formed from morphemes.\n\nA morpheme is the smallest unit of language that contains meaning.\n“Man\" is an example of a free morpheme.\nThe word \"incoming\" has three morphemes \"-in,\" \"come,\" and \"-ing.\n\n# Part-of-Speech (POS) Tagging\nWhat is POS Tagging?\nthe process of labeling each word in a sentence with its part of speech (noun, verb, adjective, etc.).\n\nExample:\nSentence: \"The quick brown fox jumps over the lazy dog.\"\nTags:    [Det, Adj, Adj, Noun, Verb, Prep, Det, Adj, Noun]\n\n* Det (Determiner)\n\n# Part-of-Speech (POS) Tagging\n\n[image omitted from source notes]\n\n# Part-of-Speech (POS) Tagging\nWhat is POS Tagging?\nAssigning a grammatical category to each word in a sentence (e.g., noun, verb, adjective).\n\nWhy POS Tagging Matters?\nEssential for parsing, machine translation, information retrieval, and sentiment analysis.\n\nParsing - a technique used to analyze and interpret the syntax of a text or program to extract relevant information\n\n# Part-of-Speech (POS) Tagging\nPOS Categories (based on Penn Treebank)\n\nPenn Treebank - one of the most known and used corpus for the evaluation of models for sequence labelling.\nSome words can have multiple POS depending on context (e.g., \"book\" as noun vs. verb).\n| Tag | Description | Example |\n| --- | --- | --- |\n| NN | Noun | book, dog |\n| VB | Verb | run, eat |\n| JJ | Adjective | quick, large |\n| RB | Adverb | slowly, always |\n| IN | Preposition | in, on, over |\n\n# Part-of-Speech (POS) Tagging\nPOS Tagging Techniques\n1. Rule-Based Tagging\nrelies on a set of hand-crafted linguistic rules and dictionary lookups to assign POS tags.\nExample Rule:\nIf a word ends in -ly, it's likely an adverb.\ne.g. “She walks quickly.”\n“quickly” ends in “-ly” → tag as RB (adverb)\nRequires linguistic expertise to write rules\nEric Brill’s Tagger (Brill Tagger): a well-known rule-based POS tagger that learns transformation rules from a training corpus.\n\n# Part-of-Speech (POS) Tagging\nPOS Tagging Techniques\n2. Statistical Tagging\nassigns tags based on the probability of a tag given a word and its context, learned from annotated corpora.\nTags a word based on likelihood.\nTechniques:\nHidden Markov Models (HMMs),\nConditional Random Fields (CRFs)\n\ncorpora – plural form of corpus\na collection of written texts, especially the entire works of a particular author or a body of writing on a particular subject.\n\n# Part-of-Speech (POS) Tagging\nPOS Tagging Techniques\n3. Neural Network-Based Tagging\nUses deep learning architectures to automatically learn complex features and contextual information from raw text for accurate tagging.\n\n# Part-of-Speech (POS) Tagging\nPOS Tagging Techniques\n3. Neural Network-Based Tagging\n\nKey Models:\nRecurrent Neural Networks (RNNs) and LSTMs → Great for sequence modeling; captures word order and dependencies.\nBi-LSTM: → Reads sequences in both directions (forward and backward), better for context.\nTransformers (like BERT): → Uses attention mechanisms to understand global sentence context.\n\nLSTM (Long Short-Term Memory) – a type of RNN\nBERT (Bidirectional Encoder Representations from Transformers)\n\n# Part-of-Speech (POS) Tagging\nComparisons:\n\n| Feature | Rule-Based | Statistical (HMM/CRF) | Neural Network-Based |\n| --- | --- | --- | --- |\n| Learning | Manual rules | Probabilistic models | Deep learning |\n| Context Handling | Limited | Local (previous tags) | Global (bi-directional context) |\n| Accuracy | Moderate | Good | High |\n| Transparency | High (explainable) | Medium | Low (black-box) |\n| Speed | Fast | Fast | Slower (unless optimized) |\n| Best Use Case | Small datasets, domains | General-purpose tagging | Large-scale, real-world tagging |\n\n# Morphological Analysis\nWhat is Morphology?\nThe study of the internal structure of words.\n\nMorphemes\nSmallest meaning-bearing units in a language.\nRoot/Base: Main part of the word (e.g., play)\nAffixes: Attachments to modify meaning or function:\nPrefix (e.g., un in unhappy)\nSuffix (e.g., -ing in playing)\nInfix (rare in English)\n\n# Morphological Analysis\nTypes of Morphological Processes\n\n| Type | Example | Description |\n| --- | --- | --- |\n| Inflection | dog → dogs | Changes tense, number, etc. (grammatical) |\n| Derivation | happy → unhappy | Creates a new word (semantic shift) |\n\n# Stemming vs. Lemmatization\n| Feature | Stemming | Lemmatization |\n| --- | --- | --- |\n| Method | Rule-based trimming | Dictionary and grammar-based |\n| Output | May not be valid word | Always valid base word |\n| Tools | Porter, Snowball stemmer | WordNet Lemmatizer |\n| Example | “running” → “run” | “better” → “good” |\n\n# Stemming vs. Lemmatization\n\n[image omitted from source notes]\n\n# Challenges in POS and Morphological Analysis\nAmbiguity\nWord meaning and tag depend on context: \"Can you can a can?\" → noun, verb, noun\n\nUnknown Words\nRare words, slang, typos\n\nDomain and Language Variability\nExample: Technical vs. literary text\nMorphologically rich languages (e.g. Finnish, Tagalog)\n\n---"
    },
    {
      "id": "quiz-paste",
      "source": "pasted-text.txt",
      "title": "Uploaded Quiz 1 Result Export",
      "body": "Which linguistic knowledge concerns the speaker’s intentions and goals?\n\nMorphology\n\n, Not Selected\n\nSyntax\n\n, Not Selected\n\nSemantics\n\n, Not Selected\nCorrect answer:\n\nPragmatics\n\nResults for question 2.\n2\n1 / 1 point\nMultiple Choice\nWhich statement about lemmatization is correct?\n\nSplits text into tokens\n\n, Not Selected\n\nRemoves punctuation\n\n, Not Selected\n\nFaster than stemming\n\n, Not Selected\nCorrect answer:\n\nUses dictionaries and grammatical information\n\nResults for question 3.\n3\n1 / 1 point\nMultiple Choice\nIn “Barack Obama was born in Hawaii,” which NLP task identifies “Hawaii” as a location?\n\nParsing\n\n, Not Selected\n\nPOS Tagging\n\n, Not Selected\nCorrect answer:\n\nNamed Entity Recognition\n\nClassification\n\n, Not Selected\nResults for question 4.\n4\n1 / 1 point\nMultiple Choice\nWhich linguistic knowledge helps a machine determine the structural relationship among words?\n\nSemantics\n\n, Not Selected\n\nPragmatics\n\n, Not Selected\nCorrect answer:\n\nSyntax\n\nMorphology\n\n, Not Selected\nResults for question 5.\n5\n1 / 1 point\nMultiple Choice\nIn NLP, a token is:\n\nA database record\n\n, Not Selected\n\nA complete paragraph\n\n, Not Selected\n\nA syntax tree\n\n, Not Selected\nCorrect answer:\n\nThe smallest unit treated separately during processing\n\nResults for question 6.\n6\n1 / 1 point\nMultiple Choice\nRemoving commas, periods, and question marks is called:\n\nNER\n\n, Not Selected\n\nClassification\n\n, Not Selected\nCorrect answer:\n\nPunctuation Removal\n\nParsing\n\n, Not Selected\nResults for question 7.\n7\n1 / 1 point\nMultiple Choice\nWhich knowledge requirement deals with the meaningful components of words?\n\nPragmatics\n\n, Not Selected\n\nDiscourse\n\n, Not Selected\n\nSyntax\n\n, Not Selected\nCorrect answer:\n\nMorphology\n\nResults for question 8.\n8\n1 / 1 point\nMultiple Choice\nWhich preprocessing task reduces words to their root form?\n\nChunking\n\n, Not Selected\n\nPOS Tagging\n\n, Not Selected\nCorrect answer:\n\nStemming\n\nParsing\n\n, Not Selected\nResults for question 9.\n9\n1 / 1 point\nMultiple Choice\nWhich NLP task assigns categories such as Spam or Not Spam?\n\nCorrect answer:\n\nText Classification\n\nWSD\n\n, Not Selected\n\nParsing\n\n, Not Selected\n\nTopic Modeling\n\n, Not Selected\nResults for question 10.\n10\n0 / 1 point\nMultiple Choice\nWhich preprocessing task splits text into words or sentences?\n\nLemmatization\n\n, Not Selected\nIncorrect answer:\n\nParsing\n\nCorrect Answer:\nTokenization\n\nTokenization\n\n, Not Selected\n\nClassification\n\n, Not Selected\nResults for question 11.\n11\n1 / 1 point\nMultiple Choice\nWhy is lowercasing commonly performed?\n\nCorrect answer:\n\nTo ensure text uniformity\n\nTo identify names\n\n, Not Selected\n\nTo summarize documents\n\n, Not Selected\n\nTo translate text\n\n, Not Selected\nResults for question 12.\n12\n1 / 1 point\nMultiple Choice\nWhich NLP task determines the correct meaning of an ambiguous word?\n\nParsing\n\n, Not Selected\n\nClassification\n\n, Not Selected\n\nNER\n\n, Not Selected\nCorrect answer:\n\nWord Sense Disambiguation (WSD)\n\nResults for question 13.\n13\n1 / 1 point\nMultiple Choice\nDetermining whether “bank” refers to a riverbank or financial institution is:\n\nParsing\n\n, Not Selected\n\nChunking\n\n, Not Selected\nCorrect answer:\n\nWord Sense Disambiguation\n\nSentiment Analysis\n\n, Not Selected\nResults for question 14.\n14\n1 / 1 point\nMultiple Choice\nWords such as “the,” “is,” and “on” are called:\n\nChunks\n\n, Not Selected\nCorrect answer:\n\nStop Words\n\nEntities\n\n, Not Selected\n\nTokens\n\n, Not Selected\nResults for question 15.\n15\n1 / 1 point\nMultiple Choice\nWhich NLP task identifies names of people, places, and organizations?\n\nTopic Modeling\n\n, Not Selected\n\nParsing\n\n, Not Selected\nCorrect answer:\n\nNamed Entity Recognition (NER)\n\nSentiment Analysis\n\n, Not Selected\nResults for question 16.\n16\n1 / 1 point\nMultiple Choice\nWhich NLP task discovers hidden themes in a collection of documents?\n\nClassification\n\n, Not Selected\n\nTranslation\n\n, Not Selected\nCorrect answer:\n\nTopic Modeling\n\nParsing\n\n, Not Selected\nResults for question 17.\n17\n1 / 1 point\nMultiple Choice\n“John loves his dog. He walks it daily.” Which task identifies that “it” refers to “dog”?\n\nClassification\n\n, Not Selected\nCorrect answer:\n\nCoreference Resolution\n\nNER\n\n, Not Selected\n\nParsing\n\n, Not Selected\nResults for question 18.\n18\n1 / 1 point\nMultiple Choice\nA machine’s ability to recognize spoken words from an audio signal relies primarily on:\n\nPragmatics\n\n, Not Selected\n\nDiscourse\n\n, Not Selected\n\nSemantics\n\n, Not Selected\nCorrect answer:\n\nPhonetics and Phonology\n\nResults for question 19.\n19\n1 / 1 point\nMultiple Choice\nIdentifying the action, actor, and object in a sentence is related to:\n\nSyntax\n\n, Not Selected\n\nMorphology\n\n, Not Selected\n\nPragmatics\n\n, Not Selected\nCorrect answer:\n\nSemantics\n\nResults for question 20.\n20\n1 / 1 point\nMultiple Choice\nTranslating “Bonjour” into “Hello” is an example of:\n\nCorrect answer:\n\nMachine Translation\n\nNER\n\n, Not Selected\n\nSentiment Analysis\n\n, Not Selected\n\nTopic Modeling"
    }
  ],
  "glossary": [
    {
      "term": "NLP",
      "definition": "A branch of AI enabling computers to understand, interpret, and generate human language.",
      "tags": [
        "fundamentals"
      ]
    },
    {
      "term": "Natural Language",
      "definition": "Human language such as English, Tagalog, Spanish, or Chinese.",
      "tags": [
        "fundamentals"
      ]
    },
    {
      "term": "Alphabet",
      "definition": "A finite, non-empty set of symbols.",
      "tags": [
        "fundamentals"
      ]
    },
    {
      "term": "String",
      "definition": "A sequence of characters or symbols.",
      "tags": [
        "fundamentals"
      ]
    },
    {
      "term": "Word",
      "definition": "A meaningful recognized sequence of characters in a natural language; in formal language theory, any finite string over an alphabet.",
      "tags": [
        "fundamentals"
      ]
    },
    {
      "term": "Formal Language",
      "definition": "A set of strings formed from an alphabet.",
      "tags": [
        "fundamentals"
      ]
    },
    {
      "term": "Language Processing",
      "definition": "Analyzing or manipulating language in human or computational contexts.",
      "tags": [
        "fundamentals"
      ]
    },
    {
      "term": "Computational Linguistics",
      "definition": "A discipline using computational methods to study language.",
      "tags": [
        "fundamentals"
      ]
    },
    {
      "term": "Phonetics and Phonology",
      "definition": "Knowledge about linguistic sounds and their systems.",
      "tags": [
        "levels"
      ]
    },
    {
      "term": "Morphology",
      "definition": "Knowledge of meaningful word components.",
      "tags": [
        "levels",
        "pos"
      ]
    },
    {
      "term": "Syntax",
      "definition": "Knowledge of structural relationships between words.",
      "tags": [
        "levels",
        "pos"
      ]
    },
    {
      "term": "Semantics",
      "definition": "Knowledge of literal meaning.",
      "tags": [
        "levels",
        "tasks"
      ]
    },
    {
      "term": "Pragmatics",
      "definition": "Knowledge of meaning relative to speaker goals and intentions.",
      "tags": [
        "levels"
      ]
    },
    {
      "term": "Discourse",
      "definition": "Knowledge of linguistic units larger than one utterance.",
      "tags": [
        "levels"
      ]
    },
    {
      "term": "Tokenization",
      "definition": "Splitting text into words, sentences, punctuation marks, or symbols.",
      "tags": [
        "tasks"
      ]
    },
    {
      "term": "Token",
      "definition": "The smallest unit treated separately during language processing.",
      "tags": [
        "tasks"
      ]
    },
    {
      "term": "Stemming",
      "definition": "Reducing words to root form with rule-based trimming; faster but less accurate.",
      "tags": [
        "tasks",
        "pos"
      ]
    },
    {
      "term": "Lemmatization",
      "definition": "Converting words to dictionary form using grammar, POS, and dictionaries.",
      "tags": [
        "tasks",
        "pos"
      ]
    },
    {
      "term": "Lowercasing",
      "definition": "Converting text to lowercase to ensure uniformity.",
      "tags": [
        "tasks"
      ]
    },
    {
      "term": "Stop Words",
      "definition": "Common words such as the, is, in, and on that often add little meaning.",
      "tags": [
        "tasks"
      ]
    },
    {
      "term": "Punctuation Removal",
      "definition": "Deleting punctuation marks from text.",
      "tags": [
        "tasks"
      ]
    },
    {
      "term": "Noise Removal",
      "definition": "Removing irrelevant content such as URLs, HTML tags, or special characters.",
      "tags": [
        "tasks"
      ]
    },
    {
      "term": "POS Tagging",
      "definition": "Assigning grammatical labels to words.",
      "tags": [
        "tasks",
        "pos"
      ]
    },
    {
      "term": "NER",
      "definition": "Named Entity Recognition; identifying names of people, places, organizations, dates, and similar entities.",
      "tags": [
        "tasks"
      ]
    },
    {
      "term": "Chunking",
      "definition": "Grouping words into shallow phrases such as noun phrases.",
      "tags": [
        "tasks",
        "pos"
      ]
    },
    {
      "term": "Syntactic Parsing",
      "definition": "Building a full parse tree of a sentence.",
      "tags": [
        "tasks",
        "pos"
      ]
    },
    {
      "term": "Dependency Parsing",
      "definition": "Showing grammatical relationships such as subject, object, and modifier.",
      "tags": [
        "tasks",
        "pos"
      ]
    },
    {
      "term": "WSD",
      "definition": "Word Sense Disambiguation; selecting the correct meaning of an ambiguous word from context.",
      "tags": [
        "tasks"
      ]
    },
    {
      "term": "Coreference Resolution",
      "definition": "Finding which expressions refer to the same entity.",
      "tags": [
        "tasks"
      ]
    },
    {
      "term": "Semantic Role Labeling",
      "definition": "Identifying roles such as agent, action, patient, theme, and recipient.",
      "tags": [
        "tasks"
      ]
    },
    {
      "term": "Sentiment Analysis",
      "definition": "Detecting positive, negative, or emotional opinion in text.",
      "tags": [
        "final",
        "sentiment",
        "tasks"
      ]
    },
    {
      "term": "Topic Modeling",
      "definition": "Extracting hidden themes from a collection of documents.",
      "tags": [
        "tasks",
        "tools"
      ]
    },
    {
      "term": "Text Classification",
      "definition": "Assigning categories such as Spam or Not Spam to text.",
      "tags": [
        "tasks"
      ]
    },
    {
      "term": "Text Summarization",
      "definition": "Producing a shorter version while preserving meaning.",
      "tags": [
        "tasks",
        "tools"
      ]
    },
    {
      "term": "Machine Translation",
      "definition": "Converting text from one language to another.",
      "tags": [
        "tasks"
      ]
    },
    {
      "term": "NLTK",
      "definition": "Educational Python NLP toolkit known for ease of use.",
      "tags": [
        "tools"
      ]
    },
    {
      "term": "spaCy",
      "definition": "Fast, production-ready Python NLP library.",
      "tags": [
        "tools"
      ]
    },
    {
      "term": "Gensim",
      "definition": "Python framework for topic modeling and similarity detection.",
      "tags": [
        "tools"
      ]
    },
    {
      "term": "Pattern",
      "definition": "NLP framework with straightforward syntax for scientific and non-scientific tasks.",
      "tags": [
        "tools"
      ]
    },
    {
      "term": "TextBlob",
      "definition": "Python library for processing textual data with simple APIs.",
      "tags": [
        "tools"
      ]
    },
    {
      "term": "Morpheme",
      "definition": "Smallest unit of language that carries meaning.",
      "tags": [
        "pos"
      ]
    },
    {
      "term": "Root / Base",
      "definition": "Main part of a word before affixes are attached.",
      "tags": [
        "pos"
      ]
    },
    {
      "term": "Affix",
      "definition": "A prefix, suffix, or infix attached to a root to modify meaning or function.",
      "tags": [
        "pos"
      ]
    },
    {
      "term": "Inflection",
      "definition": "Morphological process changing tense, number, or grammatical form without creating a new word category.",
      "tags": [
        "pos"
      ]
    },
    {
      "term": "Derivation",
      "definition": "Morphological process that creates a new word or semantic shift.",
      "tags": [
        "pos"
      ]
    },
    {
      "term": "Penn Treebank",
      "definition": "A well-known corpus and tag set for sequence labeling evaluation.",
      "tags": [
        "pos"
      ]
    },
    {
      "term": "Rule-Based Tagging",
      "definition": "POS tagging with hand-crafted linguistic rules and dictionary lookups.",
      "tags": [
        "pos"
      ]
    },
    {
      "term": "Statistical Tagging",
      "definition": "POS tagging using probabilities learned from annotated corpora, such as HMMs or CRFs.",
      "tags": [
        "pos"
      ]
    },
    {
      "term": "Neural POS Tagging",
      "definition": "POS tagging using deep learning models such as RNNs, LSTMs, Bi-LSTMs, and Transformers.",
      "tags": [
        "pos"
      ]
    },
    {
      "term": "Corpus",
      "definition": "A collection of written texts used for linguistic or NLP analysis.",
      "tags": [
        "pos",
        "models"
      ]
    },
    {
      "term": "Language Model",
      "definition": "A model that estimates sentence probability or predicts the next word.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "N-gram",
      "definition": "A sequence of N words.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Unigram",
      "definition": "A one-word sequence.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Bigram",
      "definition": "A two-word sequence.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Trigram",
      "definition": "A three-word sequence.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Data Sparsity",
      "definition": "The problem where many possible word combinations are missing from training data.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Zero Probability",
      "definition": "The issue where an unseen n-gram receives probability zero.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Smoothing",
      "definition": "Assigning non-zero probabilities to unseen n-grams.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Laplace Smoothing",
      "definition": "Add-one smoothing that adds 1 to all counts.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Add-k Smoothing",
      "definition": "A generalized additive smoothing method using a small value k.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Good-Turing Smoothing",
      "definition": "Smoothing that redistributes probability mass based on rare event counts.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Kneser-Ney Smoothing",
      "definition": "Smoothing that considers how many unique contexts a word appears in.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Backoff",
      "definition": "Using lower-order n-grams when higher-order n-grams are unseen.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Interpolation",
      "definition": "Combining unigram, bigram, and trigram probabilities with weights.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "LLM",
      "definition": "Large Language Model trained on massive corpora with deep learning to capture context and semantics.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Transformer",
      "definition": "Neural architecture using attention mechanisms to model context.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "GPT",
      "definition": "Decoder-based transformer trained for next-word prediction and text generation.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "BERT",
      "definition": "Encoder-based transformer trained with bidirectional context and masked language modeling.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Embeddings",
      "definition": "Vector representations that help models handle meaning and unseen words.",
      "tags": [
        "models"
      ]
    },
    {
      "term": "Hidden Markov Model",
      "definition": "A statistical model for sequences with hidden states and observable outputs.",
      "tags": [
        "final",
        "hmm"
      ]
    },
    {
      "term": "Hidden State",
      "definition": "An unobserved label in an HMM, such as a POS tag or entity label.",
      "tags": [
        "final",
        "hmm"
      ]
    },
    {
      "term": "Observation",
      "definition": "The visible input in an HMM, usually the word or token sequence.",
      "tags": [
        "final",
        "hmm"
      ]
    },
    {
      "term": "Transition Probability",
      "definition": "The probability of moving from one hidden state to another.",
      "tags": [
        "final",
        "hmm"
      ]
    },
    {
      "term": "Emission Probability",
      "definition": "The probability that a hidden state emits a specific observation.",
      "tags": [
        "final",
        "hmm"
      ]
    },
    {
      "term": "Viterbi Algorithm",
      "definition": "A dynamic-programming algorithm for finding the most probable hidden-state path.",
      "tags": [
        "final",
        "hmm"
      ]
    },
    {
      "term": "Word Embedding",
      "definition": "A dense vector representation of a word that captures semantic similarity.",
      "tags": [
        "final",
        "embeddings"
      ]
    },
    {
      "term": "Word2Vec",
      "definition": "A neural embedding method with CBOW and Skip-gram architectures.",
      "tags": [
        "final",
        "embeddings"
      ]
    },
    {
      "term": "CBOW",
      "definition": "Continuous Bag of Words; predicts a target word from context words.",
      "tags": [
        "final",
        "embeddings"
      ]
    },
    {
      "term": "Skip-gram",
      "definition": "A Word2Vec architecture that predicts context words from a target word.",
      "tags": [
        "final",
        "embeddings"
      ]
    },
    {
      "term": "GloVe",
      "definition": "Global Vectors; an embedding method based on word co-occurrence statistics.",
      "tags": [
        "final",
        "embeddings"
      ]
    },
    {
      "term": "Opinion Mining",
      "definition": "Extracting subjective opinions, attitudes, or evaluations from text.",
      "tags": [
        "final",
        "sentiment"
      ]
    },
    {
      "term": "Feature Extraction",
      "definition": "Turning text into numerical features for machine learning.",
      "tags": [
        "final",
        "sentiment"
      ]
    },
    {
      "term": "Dataset Splitting",
      "definition": "Dividing data into training and testing sets for model evaluation.",
      "tags": [
        "final",
        "sentiment"
      ]
    },
    {
      "term": "Accuracy",
      "definition": "The proportion of total predictions that are correct.",
      "tags": [
        "final",
        "evaluation"
      ]
    },
    {
      "term": "Precision",
      "definition": "The proportion of predicted positives that are actually positive.",
      "tags": [
        "final",
        "evaluation"
      ]
    },
    {
      "term": "Recall",
      "definition": "The proportion of actual positives that the model successfully finds.",
      "tags": [
        "final",
        "evaluation"
      ]
    },
    {
      "term": "F1 Score",
      "definition": "A metric that balances precision and recall.",
      "tags": [
        "final",
        "evaluation"
      ]
    }
  ],
  "quizBanks": {
    "quiz1": [
      {
        "id": "quiz1-1",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Which linguistic knowledge concerns the speaker's intentions and goals?",
        "answer": "Pragmatics",
        "wrong": [
          "Morphology",
          "Syntax",
          "Semantics"
        ],
        "explanation": "Pragmatics studies meaning in relation to speaker goals, intentions, and use."
      },
      {
        "id": "quiz1-2",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Which statement about lemmatization is correct?",
        "answer": "Uses dictionaries and grammatical information",
        "wrong": [
          "Splits text into tokens",
          "Removes punctuation",
          "Faster than stemming"
        ],
        "explanation": "Lemmatization uses dictionary form, grammar, and often POS information."
      },
      {
        "id": "quiz1-3",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "In 'Barack Obama was born in Hawaii,' which NLP task identifies 'Hawaii' as a location?",
        "answer": "Named Entity Recognition",
        "wrong": [
          "Parsing",
          "POS Tagging",
          "Classification"
        ],
        "explanation": "NER identifies entities such as locations, people, and organizations."
      },
      {
        "id": "quiz1-4",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Which linguistic knowledge helps a machine determine the structural relationship among words?",
        "answer": "Syntax",
        "wrong": [
          "Semantics",
          "Pragmatics",
          "Morphology"
        ],
        "explanation": "Syntax concerns word order and structural relationships."
      },
      {
        "id": "quiz1-5",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "In NLP, a token is:",
        "answer": "The smallest unit treated separately during processing",
        "wrong": [
          "A database record",
          "A complete paragraph",
          "A syntax tree"
        ],
        "explanation": "Tokens are the pieces NLP systems process separately."
      },
      {
        "id": "quiz1-6",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Removing commas, periods, and question marks is called:",
        "answer": "Punctuation Removal",
        "wrong": [
          "NER",
          "Classification",
          "Parsing"
        ],
        "explanation": "Punctuation removal deletes marks like commas and periods."
      },
      {
        "id": "quiz1-7",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Which knowledge requirement deals with the meaningful components of words?",
        "answer": "Morphology",
        "wrong": [
          "Pragmatics",
          "Discourse",
          "Syntax"
        ],
        "explanation": "Morphology studies meaningful word parts."
      },
      {
        "id": "quiz1-8",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Which preprocessing task reduces words to their root form?",
        "answer": "Stemming",
        "wrong": [
          "Chunking",
          "POS Tagging",
          "Parsing"
        ],
        "explanation": "Stemming trims words toward a root form."
      },
      {
        "id": "quiz1-9",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Which NLP task assigns categories such as Spam or Not Spam?",
        "answer": "Text Classification",
        "wrong": [
          "WSD",
          "Parsing",
          "Topic Modeling"
        ],
        "explanation": "Text classification assigns labels or categories to documents."
      },
      {
        "id": "quiz1-10",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Which preprocessing task splits text into words or sentences?",
        "answer": "Tokenization",
        "wrong": [
          "Lemmatization",
          "Parsing",
          "Classification"
        ],
        "explanation": "Tokenization breaks text into smaller units."
      },
      {
        "id": "quiz1-11",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Why is lowercasing commonly performed?",
        "answer": "To ensure text uniformity",
        "wrong": [
          "To identify names",
          "To summarize documents",
          "To translate text"
        ],
        "explanation": "Lowercasing normalizes text representation."
      },
      {
        "id": "quiz1-12",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Which NLP task determines the correct meaning of an ambiguous word?",
        "answer": "Word Sense Disambiguation (WSD)",
        "wrong": [
          "Parsing",
          "Classification",
          "NER"
        ],
        "explanation": "WSD chooses the intended sense based on context."
      },
      {
        "id": "quiz1-13",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Determining whether 'bank' refers to a riverbank or financial institution is:",
        "answer": "Word Sense Disambiguation",
        "wrong": [
          "Parsing",
          "Chunking",
          "Sentiment Analysis"
        ],
        "explanation": "This is a classic WSD example."
      },
      {
        "id": "quiz1-14",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Words such as 'the,' 'is,' and 'on' are called:",
        "answer": "Stop Words",
        "wrong": [
          "Chunks",
          "Entities",
          "Tokens"
        ],
        "explanation": "Stop words are common function words that may add little meaning in some tasks."
      },
      {
        "id": "quiz1-15",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Which NLP task identifies names of people, places, and organizations?",
        "answer": "Named Entity Recognition (NER)",
        "wrong": [
          "Topic Modeling",
          "Parsing",
          "Sentiment Analysis"
        ],
        "explanation": "NER extracts named entities."
      },
      {
        "id": "quiz1-16",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Which NLP task discovers hidden themes in a collection of documents?",
        "answer": "Topic Modeling",
        "wrong": [
          "Classification",
          "Translation",
          "Parsing"
        ],
        "explanation": "Topic modeling finds abstract themes in document collections."
      },
      {
        "id": "quiz1-17",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "'John loves his dog. He walks it daily.' Which task identifies that 'it' refers to 'dog'?",
        "answer": "Coreference Resolution",
        "wrong": [
          "Classification",
          "NER",
          "Parsing"
        ],
        "explanation": "Coreference resolution links mentions to the same entity."
      },
      {
        "id": "quiz1-18",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "A machine's ability to recognize spoken words from an audio signal relies primarily on:",
        "answer": "Phonetics and Phonology",
        "wrong": [
          "Pragmatics",
          "Discourse",
          "Semantics"
        ],
        "explanation": "Speech recognition depends heavily on sound knowledge."
      },
      {
        "id": "quiz1-19",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Identifying the action, actor, and object in a sentence is related to:",
        "answer": "Semantics",
        "wrong": [
          "Syntax",
          "Morphology",
          "Pragmatics"
        ],
        "explanation": "Semantic analysis captures meaning roles such as action, actor, and object."
      },
      {
        "id": "quiz1-20",
        "source": "Quiz 1",
        "set": "quiz1",
        "tag": "Quiz 1",
        "prompt": "Translating 'Bonjour' into 'Hello' is an example of:",
        "answer": "Machine Translation",
        "wrong": [
          "NER",
          "Sentiment Analysis",
          "Topic Modeling"
        ],
        "explanation": "Machine translation converts text between languages."
      }
    ],
    "fullReview": [
      {
        "id": "full-review-1",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which linguistic knowledge concerns the speaker's intentions and goals?",
        "answer": "Pragmatics",
        "wrong": [
          "Morphology",
          "Syntax",
          "Semantics"
        ],
        "explanation": "Pragmatics studies meaning in relation to speaker goals, intentions, and use."
      },
      {
        "id": "full-review-2",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which statement about lemmatization is correct?",
        "answer": "Uses dictionaries and grammatical information",
        "wrong": [
          "Splits text into tokens",
          "Removes punctuation",
          "Faster than stemming"
        ],
        "explanation": "Lemmatization uses dictionary form, grammar, and often POS information."
      },
      {
        "id": "full-review-3",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "In 'Barack Obama was born in Hawaii,' which NLP task identifies 'Hawaii' as a location?",
        "answer": "Named Entity Recognition",
        "wrong": [
          "Parsing",
          "POS Tagging",
          "Classification"
        ],
        "explanation": "NER identifies entities such as locations, people, and organizations."
      },
      {
        "id": "full-review-4",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which linguistic knowledge helps a machine determine the structural relationship among words?",
        "answer": "Syntax",
        "wrong": [
          "Semantics",
          "Pragmatics",
          "Morphology"
        ],
        "explanation": "Syntax concerns word order and structural relationships."
      },
      {
        "id": "full-review-5",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "In NLP, a token is:",
        "answer": "The smallest unit treated separately during processing",
        "wrong": [
          "A database record",
          "A complete paragraph",
          "A syntax tree"
        ],
        "explanation": "Tokens are the pieces NLP systems process separately."
      },
      {
        "id": "full-review-6",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Removing commas, periods, and question marks is called:",
        "answer": "Punctuation Removal",
        "wrong": [
          "NER",
          "Classification",
          "Parsing"
        ],
        "explanation": "Punctuation removal deletes marks like commas and periods."
      },
      {
        "id": "full-review-7",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which knowledge requirement deals with the meaningful components of words?",
        "answer": "Morphology",
        "wrong": [
          "Pragmatics",
          "Discourse",
          "Syntax"
        ],
        "explanation": "Morphology studies meaningful word parts."
      },
      {
        "id": "full-review-8",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which preprocessing task reduces words to their root form?",
        "answer": "Stemming",
        "wrong": [
          "Chunking",
          "POS Tagging",
          "Parsing"
        ],
        "explanation": "Stemming trims words toward a root form."
      },
      {
        "id": "full-review-9",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which NLP task assigns categories such as Spam or Not Spam?",
        "answer": "Text Classification",
        "wrong": [
          "WSD",
          "Parsing",
          "Topic Modeling"
        ],
        "explanation": "Text classification assigns labels or categories to documents."
      },
      {
        "id": "full-review-10",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which preprocessing task splits text into words or sentences?",
        "answer": "Tokenization",
        "wrong": [
          "Lemmatization",
          "Parsing",
          "Classification"
        ],
        "explanation": "Tokenization breaks text into smaller units."
      },
      {
        "id": "full-review-11",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Why is lowercasing commonly performed?",
        "answer": "To ensure text uniformity",
        "wrong": [
          "To identify names",
          "To summarize documents",
          "To translate text"
        ],
        "explanation": "Lowercasing normalizes text representation."
      },
      {
        "id": "full-review-12",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which NLP task determines the correct meaning of an ambiguous word?",
        "answer": "Word Sense Disambiguation (WSD)",
        "wrong": [
          "Parsing",
          "Classification",
          "NER"
        ],
        "explanation": "WSD chooses the intended sense based on context."
      },
      {
        "id": "full-review-13",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Determining whether 'bank' refers to a riverbank or financial institution is:",
        "answer": "Word Sense Disambiguation",
        "wrong": [
          "Parsing",
          "Chunking",
          "Sentiment Analysis"
        ],
        "explanation": "This is a classic WSD example."
      },
      {
        "id": "full-review-14",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Words such as 'the,' 'is,' and 'on' are called:",
        "answer": "Stop Words",
        "wrong": [
          "Chunks",
          "Entities",
          "Tokens"
        ],
        "explanation": "Stop words are common function words that may add little meaning in some tasks."
      },
      {
        "id": "full-review-15",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which NLP task identifies names of people, places, and organizations?",
        "answer": "Named Entity Recognition (NER)",
        "wrong": [
          "Topic Modeling",
          "Parsing",
          "Sentiment Analysis"
        ],
        "explanation": "NER extracts named entities."
      },
      {
        "id": "full-review-16",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which NLP task discovers hidden themes in a collection of documents?",
        "answer": "Topic Modeling",
        "wrong": [
          "Classification",
          "Translation",
          "Parsing"
        ],
        "explanation": "Topic modeling finds abstract themes in document collections."
      },
      {
        "id": "full-review-17",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "'John loves his dog. He walks it daily.' Which task identifies that 'it' refers to 'dog'?",
        "answer": "Coreference Resolution",
        "wrong": [
          "Classification",
          "NER",
          "Parsing"
        ],
        "explanation": "Coreference resolution links mentions to the same entity."
      },
      {
        "id": "full-review-18",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "A machine's ability to recognize spoken words from an audio signal relies primarily on:",
        "answer": "Phonetics and Phonology",
        "wrong": [
          "Pragmatics",
          "Discourse",
          "Semantics"
        ],
        "explanation": "Speech recognition depends heavily on sound knowledge."
      },
      {
        "id": "full-review-19",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Identifying the action, actor, and object in a sentence is related to:",
        "answer": "Semantics",
        "wrong": [
          "Syntax",
          "Morphology",
          "Pragmatics"
        ],
        "explanation": "Semantic analysis captures meaning roles such as action, actor, and object."
      },
      {
        "id": "full-review-20",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Translating 'Bonjour' into 'Hello' is an example of:",
        "answer": "Machine Translation",
        "wrong": [
          "NER",
          "Sentiment Analysis",
          "Topic Modeling"
        ],
        "explanation": "Machine translation converts text between languages."
      },
      {
        "id": "full-review-21",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which field is NLP located between according to the introduction slides?",
        "answer": "Computer Science/AI and Linguistics",
        "wrong": [
          "Biology and Chemistry",
          "Networking and Hardware",
          "Accounting and Statistics"
        ],
        "explanation": "NLP sits at the intersection of AI/computer science and linguistics."
      },
      {
        "id": "full-review-22",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is the formal definition of a language?",
        "answer": "A set of strings over an alphabet",
        "wrong": [
          "A list of only meaningful dictionary words",
          "A speech signal only",
          "A tree of syntactic dependencies"
        ],
        "explanation": "In formal language theory, a language is a set of strings from an alphabet."
      },
      {
        "id": "full-review-23",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which task groups words into noun phrases rather than building a full parse tree?",
        "answer": "Chunking",
        "wrong": [
          "Machine Translation",
          "Topic Modeling",
          "Noise Removal"
        ],
        "explanation": "Chunking or shallow parsing groups words into chunks."
      },
      {
        "id": "full-review-24",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which task shows relationships like subject, object, and modifier?",
        "answer": "Dependency Parsing",
        "wrong": [
          "Lowercasing",
          "Stemming",
          "Sentiment Analysis"
        ],
        "explanation": "Dependency parsing marks grammatical relationships between words."
      },
      {
        "id": "full-review-25",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which library is designed to be fast and production-ready?",
        "answer": "spaCy",
        "wrong": [
          "Pattern",
          "Gensim",
          "TextBlob"
        ],
        "explanation": "spaCy focuses on production use and speed."
      },
      {
        "id": "full-review-26",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which library is especially associated with topic modeling and similarity detection?",
        "answer": "Gensim",
        "wrong": [
          "NLTK",
          "TextBlob",
          "Pattern"
        ],
        "explanation": "Gensim specializes in topic modeling and similarity."
      },
      {
        "id": "full-review-27",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which TextBlob feature is specifically mentioned in the tools notes?",
        "answer": "Noun phrase extraction",
        "wrong": [
          "Packet switching",
          "GPU scheduling",
          "Cache coherency"
        ],
        "explanation": "TextBlob includes noun phrase extraction."
      },
      {
        "id": "full-review-28",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is POS tagging?",
        "answer": "Assigning grammatical categories to words",
        "wrong": [
          "Removing URLs from text",
          "Compressing documents",
          "Translating all words"
        ],
        "explanation": "POS tagging labels words as noun, verb, adjective, and so on."
      },
      {
        "id": "full-review-29",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which POS tag is commonly used for adjectives in Penn Treebank-style tags?",
        "answer": "JJ",
        "wrong": [
          "NN",
          "VB",
          "IN"
        ],
        "explanation": "JJ marks adjectives."
      },
      {
        "id": "full-review-30",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which POS tagging technique uses hand-crafted linguistic rules?",
        "answer": "Rule-Based Tagging",
        "wrong": [
          "Statistical Tagging",
          "Neural Tagging",
          "Masked Modeling"
        ],
        "explanation": "Rule-based tagging depends on rules and dictionary lookups."
      },
      {
        "id": "full-review-31",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which statistical POS models were mentioned in the slides?",
        "answer": "HMMs and CRFs",
        "wrong": [
          "GPT and BERT only",
          "Kneser-Ney and Backoff",
          "TF-IDF and LSA only"
        ],
        "explanation": "The statistical tagging slide mentions Hidden Markov Models and Conditional Random Fields."
      },
      {
        "id": "full-review-32",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which neural model reads sequences in both directions for better context?",
        "answer": "Bi-LSTM",
        "wrong": [
          "Unigram",
          "Porter Stemmer",
          "Laplace Model"
        ],
        "explanation": "Bi-LSTM uses forward and backward sequence information."
      },
      {
        "id": "full-review-33",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is the smallest meaning-bearing unit in language?",
        "answer": "Morpheme",
        "wrong": [
          "Token only",
          "Corpus",
          "Trigram"
        ],
        "explanation": "A morpheme is the smallest unit that carries meaning."
      },
      {
        "id": "full-review-34",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What type of morpheme is 'un-' in 'unhappy'?",
        "answer": "Prefix",
        "wrong": [
          "Suffix",
          "Root",
          "Corpus"
        ],
        "explanation": "A prefix attaches before the root."
      },
      {
        "id": "full-review-35",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which morphological process changes tense, number, or grammatical form?",
        "answer": "Inflection",
        "wrong": [
          "Derivation",
          "NER",
          "Interpolation"
        ],
        "explanation": "Inflection changes grammatical features like number or tense."
      },
      {
        "id": "full-review-36",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which morphological process creates a new word or semantic shift?",
        "answer": "Derivation",
        "wrong": [
          "Inflection",
          "Lowercasing",
          "Parsing"
        ],
        "explanation": "Derivation can create new words such as happy -> unhappy."
      },
      {
        "id": "full-review-37",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which method may produce non-words because it trims by rules?",
        "answer": "Stemming",
        "wrong": [
          "Lemmatization",
          "NER",
          "Dependency Parsing"
        ],
        "explanation": "Stemming is fast but can produce invalid forms."
      },
      {
        "id": "full-review-38",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which method uses WordNet Lemmatizer as an example tool?",
        "answer": "Lemmatization",
        "wrong": [
          "Punctuation Removal",
          "Backoff",
          "NER"
        ],
        "explanation": "The slides list WordNet Lemmatizer under lemmatization."
      },
      {
        "id": "full-review-39",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What does a language model predict?",
        "answer": "How likely a sentence or next word is",
        "wrong": [
          "Only speaker age",
          "Only punctuation location",
          "Only HTML tags"
        ],
        "explanation": "Language models estimate sentence naturalness and next-word probabilities."
      },
      {
        "id": "full-review-40",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is a bigram?",
        "answer": "A two-word sequence",
        "wrong": [
          "A one-word sequence",
          "A three-word sequence",
          "A whole document"
        ],
        "explanation": "A bigram contains two words."
      },
      {
        "id": "full-review-41",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is a trigram?",
        "answer": "A three-word sequence",
        "wrong": [
          "A two-character alphabet",
          "A POS tag only",
          "A full parse tree"
        ],
        "explanation": "A trigram contains three words."
      },
      {
        "id": "full-review-42",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is the main limitation of unseen n-grams?",
        "answer": "They can receive zero probability",
        "wrong": [
          "They always improve probability",
          "They create perfect translations",
          "They remove all ambiguity"
        ],
        "explanation": "Unseen combinations cause the zero-probability problem."
      },
      {
        "id": "full-review-43",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is smoothing used for?",
        "answer": "Handling zero probabilities in n-gram models",
        "wrong": [
          "Turning speech into sound waves",
          "Replacing all parsing",
          "Deleting all stop words"
        ],
        "explanation": "Smoothing assigns non-zero probabilities to unseen n-grams."
      },
      {
        "id": "full-review-44",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which smoothing method adds 1 to all counts?",
        "answer": "Laplace smoothing",
        "wrong": [
          "Good-Turing smoothing",
          "Kneser-Ney smoothing",
          "Backoff"
        ],
        "explanation": "Laplace or add-one smoothing adds 1 to every count."
      },
      {
        "id": "full-review-45",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is Add-k smoothing?",
        "answer": "Adding a small value k such as 0.1 to counts",
        "wrong": [
          "Always adding exactly 1",
          "Deleting rare events",
          "Using only trigrams"
        ],
        "explanation": "Add-k generalizes add-one smoothing with a smaller constant."
      },
      {
        "id": "full-review-46",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which smoothing method looks at how often rare events occur?",
        "answer": "Good-Turing",
        "wrong": [
          "Lowercasing",
          "Chunking",
          "POS Tagging"
        ],
        "explanation": "Good-Turing adjusts counts based on rare event frequencies."
      },
      {
        "id": "full-review-47",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which smoothing method considers the number of unique contexts a word appears in?",
        "answer": "Kneser-Ney",
        "wrong": [
          "Laplace only",
          "Stemming",
          "Rule-based tagging"
        ],
        "explanation": "Kneser-Ney uses continuation or context diversity intuition."
      },
      {
        "id": "full-review-48",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What does backoff do when a trigram is unseen?",
        "answer": "Uses lower-order n-grams such as bigrams or unigrams",
        "wrong": [
          "Assigns every word POS tag NN",
          "Deletes the sentence",
          "Translates the sentence"
        ],
        "explanation": "Backoff uses what it knows at lower n-gram orders."
      },
      {
        "id": "full-review-49",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What does interpolation do?",
        "answer": "Blends unigram, bigram, and trigram probabilities with weights",
        "wrong": [
          "Chooses only the highest-order n-gram",
          "Removes all rare words",
          "Builds a parse tree"
        ],
        "explanation": "Interpolation combines different n-gram levels."
      },
      {
        "id": "full-review-50",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which statement correctly compares GPT and BERT?",
        "answer": "GPT is decoder-based for next-word generation, while BERT is encoder-based and bidirectional",
        "wrong": [
          "GPT is a smoothing method, while BERT is a stemming algorithm",
          "GPT only removes punctuation, while BERT only removes stop words",
          "GPT is a topic model, while BERT is a dictionary"
        ],
        "explanation": "Both are Transformer-based LLMs, but GPT is decoder-style generation and BERT is encoder-style bidirectional understanding."
      }
    ],
    "finalTopics": [
      {
        "id": "final-topic-1",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "What is a Hidden Markov Model in NLP?",
        "answer": "A statistical sequence model with hidden states that generate observable words",
        "wrong": [
          "A dictionary of word roots",
          "A rule for removing punctuation",
          "A vector-only sentiment score"
        ],
        "explanation": "HMMs model hidden label sequences behind observed words."
      },
      {
        "id": "final-topic-2",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "In an HMM for POS tagging, what are the hidden states?",
        "answer": "The labels or tags such as NOUN, VERB, or named-entity labels",
        "wrong": [
          "The raw words in the sentence",
          "The punctuation marks only",
          "The final accuracy score"
        ],
        "explanation": "The states are hidden labels; the words are observations."
      },
      {
        "id": "final-topic-3",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "In an HMM, what are observations?",
        "answer": "The actual words or tokens that the model sees",
        "wrong": [
          "The hidden tag sequence",
          "The final model report",
          "The training/test split ratio"
        ],
        "explanation": "Observations are the visible sequence, such as words in a sentence."
      },
      {
        "id": "final-topic-4",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "What does a transition probability describe in an HMM?",
        "answer": "The likelihood of moving from one hidden state to another",
        "wrong": [
          "The likelihood of deleting a stop word",
          "The vector size of an embedding",
          "The sentiment label of a review"
        ],
        "explanation": "Transitions model state-to-state movement."
      },
      {
        "id": "final-topic-5",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "What does an emission probability describe in an HMM?",
        "answer": "The likelihood that a hidden state emits a particular observed word",
        "wrong": [
          "The chance a model uses a GPU",
          "The number of documents in a corpus",
          "The ratio of train to test data"
        ],
        "explanation": "Emissions connect hidden states to visible words."
      },
      {
        "id": "final-topic-6",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "Which algorithm is commonly used to decode the most probable state sequence in an HMM?",
        "answer": "Viterbi algorithm",
        "wrong": [
          "K-means clustering",
          "Laplace smoothing",
          "Byte-pair encoding"
        ],
        "explanation": "Viterbi finds the most likely hidden-state path for an observation sequence."
      },
      {
        "id": "final-topic-7",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "Why are HMMs useful for POS tagging and NER?",
        "answer": "They model language as a sequence where each label depends on context",
        "wrong": [
          "They remove the need for labeled data in every case",
          "They store only one-hot word IDs",
          "They translate text automatically"
        ],
        "explanation": "POS tagging and NER are sequence-labeling tasks."
      },
      {
        "id": "final-topic-8",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Word Embeddings",
        "prompt": "What are word embeddings?",
        "answer": "Dense vector representations that capture word meaning and similarity",
        "wrong": [
          "Lists of punctuation marks",
          "Only alphabetical sorting rules",
          "Manual grammar trees for sentences"
        ],
        "explanation": "Embeddings represent words in a continuous vector space."
      },
      {
        "id": "final-topic-9",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Word Embeddings",
        "prompt": "Why are embeddings more useful than simple one-hot vectors?",
        "answer": "They preserve semantic relationships between words",
        "wrong": [
          "They always require no training data",
          "They remove grammar from text",
          "They make every word equally unrelated"
        ],
        "explanation": "Embeddings can place similar words close together in vector space."
      },
      {
        "id": "final-topic-10",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Word2Vec",
        "prompt": "What does CBOW do in Word2Vec?",
        "answer": "Predicts a target word from surrounding context words",
        "wrong": [
          "Predicts context words from one target word",
          "Counts punctuation frequency only",
          "Chooses sentiment labels manually"
        ],
        "explanation": "CBOW stands for Continuous Bag of Words and uses context to predict the center word."
      },
      {
        "id": "final-topic-11",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Word2Vec",
        "prompt": "What does Skip-gram do in Word2Vec?",
        "answer": "Predicts surrounding context words from a target word",
        "wrong": [
          "Predicts a target word from all context words",
          "Deletes all rare words",
          "Builds only parse trees"
        ],
        "explanation": "Skip-gram reverses CBOW's direction."
      },
      {
        "id": "final-topic-12",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "GloVe",
        "prompt": "What is GloVe based on?",
        "answer": "Global word co-occurrence statistics",
        "wrong": [
          "Only hand-written grammar rules",
          "Only local spelling edits",
          "Only punctuation removal"
        ],
        "explanation": "GloVe learns vectors from global co-occurrence patterns."
      },
      {
        "id": "final-topic-13",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Word Embeddings",
        "prompt": "In word embeddings, what does context mean?",
        "answer": "The surrounding words or sentence where a word appears",
        "wrong": [
          "The file extension of a dataset",
          "The color of a chart",
          "The number of CPU cores"
        ],
        "explanation": "Context helps determine a word's meaning."
      },
      {
        "id": "final-topic-14",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Analysis",
        "prompt": "What does sentiment analysis identify?",
        "answer": "Opinion polarity or emotion in text",
        "wrong": [
          "Only the POS tag of each word",
          "Only the hidden Markov states",
          "Only named locations"
        ],
        "explanation": "Sentiment analysis classifies attitudes such as positive, negative, or neutral."
      },
      {
        "id": "final-topic-15",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Analysis",
        "prompt": "What is opinion mining closely related to?",
        "answer": "Extracting subjective opinions from text",
        "wrong": [
          "Converting vectors back to images",
          "Removing all syntax",
          "Sorting tokens alphabetically"
        ],
        "explanation": "Opinion mining focuses on opinions, attitudes, and subjective content."
      },
      {
        "id": "final-topic-16",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Workflow",
        "prompt": "What is the first step in a typical sentiment-analysis methodology?",
        "answer": "Data gathering",
        "wrong": [
          "Model deployment",
          "Result interpretation",
          "Final report formatting"
        ],
        "explanation": "You first collect the text data to analyze."
      },
      {
        "id": "final-topic-17",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Workflow",
        "prompt": "What does data aggregation do in a sentiment-analysis project?",
        "answer": "Combines collected data from relevant sources",
        "wrong": [
          "Assigns POS tags to a single word",
          "Chooses the Viterbi path",
          "Creates only word embeddings"
        ],
        "explanation": "Aggregation gathers and combines the available data."
      },
      {
        "id": "final-topic-18",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Workflow",
        "prompt": "What is data preprocessing for sentiment analysis?",
        "answer": "Cleaning and preparing raw text for modeling",
        "wrong": [
          "Writing the final reflection only",
          "Choosing hidden states only",
          "Publishing a web page"
        ],
        "explanation": "Preprocessing may include cleaning, normalization, tokenization, and noise removal."
      },
      {
        "id": "final-topic-19",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Workflow",
        "prompt": "What is sentiment labeling?",
        "answer": "Assigning sentiment classes such as positive, negative, or neutral",
        "wrong": [
          "Turning words into hidden states only",
          "Deleting every adjective",
          "Ranking algorithms by Big-O"
        ],
        "explanation": "Labels are needed for supervised sentiment models."
      },
      {
        "id": "final-topic-20",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Feature Extraction",
        "prompt": "What does feature extraction or vectorization do?",
        "answer": "Transforms text into numerical features a model can use",
        "wrong": [
          "Translates every sentence into French",
          "Marks only line breaks",
          "Removes the need for evaluation"
        ],
        "explanation": "Machine learning models need numerical representations of text."
      },
      {
        "id": "final-topic-21",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "Why split a dataset into training and testing data?",
        "answer": "To train on one portion and evaluate on unseen examples",
        "wrong": [
          "To make every review positive",
          "To remove all named entities",
          "To avoid model evaluation"
        ],
        "explanation": "A test set checks whether the model generalizes."
      },
      {
        "id": "final-topic-22",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Training",
        "prompt": "What happens during model training?",
        "answer": "The model learns patterns from labeled data",
        "wrong": [
          "The model deletes all observations",
          "The dataset is hidden from the algorithm forever",
          "Only a report is formatted"
        ],
        "explanation": "Training fits model parameters to data."
      },
      {
        "id": "final-topic-23",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "What happens during model testing and evaluation?",
        "answer": "Performance is measured on held-out or unseen data",
        "wrong": [
          "Every hidden state is manually typed",
          "Only the title slide is checked",
          "The text is converted to audio only"
        ],
        "explanation": "Evaluation checks model quality using metrics and examples the model did not train on."
      },
      {
        "id": "final-topic-24",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Workflow",
        "prompt": "Which deliverable usually stores labeled and cleaned sentiment data?",
        "answer": "A CSV dataset",
        "wrong": [
          "A router table",
          "A cache-coherency log",
          "A syntax-only tree image"
        ],
        "explanation": "The methodology notes list a labeled and cleaned dataset as a CSV deliverable."
      },
      {
        "id": "final-topic-25",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "What is the purpose of a model evaluation report?",
        "answer": "To document model performance, testing results, and interpretation",
        "wrong": [
          "To hide model errors",
          "To replace the dataset",
          "To avoid preprocessing"
        ],
        "explanation": "Evaluation reports explain how well the sentiment model performed."
      },
      {
        "id": "final-topic-26",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "Which metric measures the proportion of all predictions that were correct?",
        "answer": "Accuracy",
        "wrong": [
          "Emission probability",
          "Context window",
          "Stop-word rate"
        ],
        "explanation": "Accuracy is correct predictions divided by total predictions."
      },
      {
        "id": "final-topic-27",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "Which metric is especially useful when false positives matter?",
        "answer": "Precision",
        "wrong": [
          "Transition probability",
          "CBOW",
          "Discourse"
        ],
        "explanation": "Precision asks how many predicted positives were actually positive."
      },
      {
        "id": "final-topic-28",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "Which metric is especially useful when false negatives matter?",
        "answer": "Recall",
        "wrong": [
          "GloVe",
          "Syntax",
          "Tokenization"
        ],
        "explanation": "Recall asks how many actual positives were found."
      },
      {
        "id": "final-topic-29",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "What does F1 score balance?",
        "answer": "Precision and recall",
        "wrong": [
          "Transition and emission probabilities",
          "Syntax and punctuation",
          "CBOW and dataset splitting only"
        ],
        "explanation": "F1 is the harmonic mean of precision and recall."
      },
      {
        "id": "final-topic-30",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Workflow",
        "prompt": "What is result interpretation and reflection for?",
        "answer": "Explaining what the model results mean and what can be improved",
        "wrong": [
          "Skipping all testing",
          "Replacing NLP tools with hardware",
          "Manually assigning every hidden state"
        ],
        "explanation": "The final workflow step turns metrics into insight and improvement plans."
      }
    ],
    "everything": [
      {
        "id": "full-review-1",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which linguistic knowledge concerns the speaker's intentions and goals?",
        "answer": "Pragmatics",
        "wrong": [
          "Morphology",
          "Syntax",
          "Semantics"
        ],
        "explanation": "Pragmatics studies meaning in relation to speaker goals, intentions, and use."
      },
      {
        "id": "full-review-2",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which statement about lemmatization is correct?",
        "answer": "Uses dictionaries and grammatical information",
        "wrong": [
          "Splits text into tokens",
          "Removes punctuation",
          "Faster than stemming"
        ],
        "explanation": "Lemmatization uses dictionary form, grammar, and often POS information."
      },
      {
        "id": "full-review-3",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "In 'Barack Obama was born in Hawaii,' which NLP task identifies 'Hawaii' as a location?",
        "answer": "Named Entity Recognition",
        "wrong": [
          "Parsing",
          "POS Tagging",
          "Classification"
        ],
        "explanation": "NER identifies entities such as locations, people, and organizations."
      },
      {
        "id": "full-review-4",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which linguistic knowledge helps a machine determine the structural relationship among words?",
        "answer": "Syntax",
        "wrong": [
          "Semantics",
          "Pragmatics",
          "Morphology"
        ],
        "explanation": "Syntax concerns word order and structural relationships."
      },
      {
        "id": "full-review-5",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "In NLP, a token is:",
        "answer": "The smallest unit treated separately during processing",
        "wrong": [
          "A database record",
          "A complete paragraph",
          "A syntax tree"
        ],
        "explanation": "Tokens are the pieces NLP systems process separately."
      },
      {
        "id": "full-review-6",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Removing commas, periods, and question marks is called:",
        "answer": "Punctuation Removal",
        "wrong": [
          "NER",
          "Classification",
          "Parsing"
        ],
        "explanation": "Punctuation removal deletes marks like commas and periods."
      },
      {
        "id": "full-review-7",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which knowledge requirement deals with the meaningful components of words?",
        "answer": "Morphology",
        "wrong": [
          "Pragmatics",
          "Discourse",
          "Syntax"
        ],
        "explanation": "Morphology studies meaningful word parts."
      },
      {
        "id": "full-review-8",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which preprocessing task reduces words to their root form?",
        "answer": "Stemming",
        "wrong": [
          "Chunking",
          "POS Tagging",
          "Parsing"
        ],
        "explanation": "Stemming trims words toward a root form."
      },
      {
        "id": "full-review-9",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which NLP task assigns categories such as Spam or Not Spam?",
        "answer": "Text Classification",
        "wrong": [
          "WSD",
          "Parsing",
          "Topic Modeling"
        ],
        "explanation": "Text classification assigns labels or categories to documents."
      },
      {
        "id": "full-review-10",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which preprocessing task splits text into words or sentences?",
        "answer": "Tokenization",
        "wrong": [
          "Lemmatization",
          "Parsing",
          "Classification"
        ],
        "explanation": "Tokenization breaks text into smaller units."
      },
      {
        "id": "full-review-11",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Why is lowercasing commonly performed?",
        "answer": "To ensure text uniformity",
        "wrong": [
          "To identify names",
          "To summarize documents",
          "To translate text"
        ],
        "explanation": "Lowercasing normalizes text representation."
      },
      {
        "id": "full-review-12",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which NLP task determines the correct meaning of an ambiguous word?",
        "answer": "Word Sense Disambiguation (WSD)",
        "wrong": [
          "Parsing",
          "Classification",
          "NER"
        ],
        "explanation": "WSD chooses the intended sense based on context."
      },
      {
        "id": "full-review-13",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Determining whether 'bank' refers to a riverbank or financial institution is:",
        "answer": "Word Sense Disambiguation",
        "wrong": [
          "Parsing",
          "Chunking",
          "Sentiment Analysis"
        ],
        "explanation": "This is a classic WSD example."
      },
      {
        "id": "full-review-14",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Words such as 'the,' 'is,' and 'on' are called:",
        "answer": "Stop Words",
        "wrong": [
          "Chunks",
          "Entities",
          "Tokens"
        ],
        "explanation": "Stop words are common function words that may add little meaning in some tasks."
      },
      {
        "id": "full-review-15",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which NLP task identifies names of people, places, and organizations?",
        "answer": "Named Entity Recognition (NER)",
        "wrong": [
          "Topic Modeling",
          "Parsing",
          "Sentiment Analysis"
        ],
        "explanation": "NER extracts named entities."
      },
      {
        "id": "full-review-16",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Which NLP task discovers hidden themes in a collection of documents?",
        "answer": "Topic Modeling",
        "wrong": [
          "Classification",
          "Translation",
          "Parsing"
        ],
        "explanation": "Topic modeling finds abstract themes in document collections."
      },
      {
        "id": "full-review-17",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "'John loves his dog. He walks it daily.' Which task identifies that 'it' refers to 'dog'?",
        "answer": "Coreference Resolution",
        "wrong": [
          "Classification",
          "NER",
          "Parsing"
        ],
        "explanation": "Coreference resolution links mentions to the same entity."
      },
      {
        "id": "full-review-18",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "A machine's ability to recognize spoken words from an audio signal relies primarily on:",
        "answer": "Phonetics and Phonology",
        "wrong": [
          "Pragmatics",
          "Discourse",
          "Semantics"
        ],
        "explanation": "Speech recognition depends heavily on sound knowledge."
      },
      {
        "id": "full-review-19",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Identifying the action, actor, and object in a sentence is related to:",
        "answer": "Semantics",
        "wrong": [
          "Syntax",
          "Morphology",
          "Pragmatics"
        ],
        "explanation": "Semantic analysis captures meaning roles such as action, actor, and object."
      },
      {
        "id": "full-review-20",
        "source": "Quiz 1",
        "set": "full-review",
        "tag": "Quiz 1",
        "prompt": "Translating 'Bonjour' into 'Hello' is an example of:",
        "answer": "Machine Translation",
        "wrong": [
          "NER",
          "Sentiment Analysis",
          "Topic Modeling"
        ],
        "explanation": "Machine translation converts text between languages."
      },
      {
        "id": "full-review-21",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which field is NLP located between according to the introduction slides?",
        "answer": "Computer Science/AI and Linguistics",
        "wrong": [
          "Biology and Chemistry",
          "Networking and Hardware",
          "Accounting and Statistics"
        ],
        "explanation": "NLP sits at the intersection of AI/computer science and linguistics."
      },
      {
        "id": "full-review-22",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is the formal definition of a language?",
        "answer": "A set of strings over an alphabet",
        "wrong": [
          "A list of only meaningful dictionary words",
          "A speech signal only",
          "A tree of syntactic dependencies"
        ],
        "explanation": "In formal language theory, a language is a set of strings from an alphabet."
      },
      {
        "id": "full-review-23",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which task groups words into noun phrases rather than building a full parse tree?",
        "answer": "Chunking",
        "wrong": [
          "Machine Translation",
          "Topic Modeling",
          "Noise Removal"
        ],
        "explanation": "Chunking or shallow parsing groups words into chunks."
      },
      {
        "id": "full-review-24",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which task shows relationships like subject, object, and modifier?",
        "answer": "Dependency Parsing",
        "wrong": [
          "Lowercasing",
          "Stemming",
          "Sentiment Analysis"
        ],
        "explanation": "Dependency parsing marks grammatical relationships between words."
      },
      {
        "id": "full-review-25",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which library is designed to be fast and production-ready?",
        "answer": "spaCy",
        "wrong": [
          "Pattern",
          "Gensim",
          "TextBlob"
        ],
        "explanation": "spaCy focuses on production use and speed."
      },
      {
        "id": "full-review-26",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which library is especially associated with topic modeling and similarity detection?",
        "answer": "Gensim",
        "wrong": [
          "NLTK",
          "TextBlob",
          "Pattern"
        ],
        "explanation": "Gensim specializes in topic modeling and similarity."
      },
      {
        "id": "full-review-27",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which TextBlob feature is specifically mentioned in the tools notes?",
        "answer": "Noun phrase extraction",
        "wrong": [
          "Packet switching",
          "GPU scheduling",
          "Cache coherency"
        ],
        "explanation": "TextBlob includes noun phrase extraction."
      },
      {
        "id": "full-review-28",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is POS tagging?",
        "answer": "Assigning grammatical categories to words",
        "wrong": [
          "Removing URLs from text",
          "Compressing documents",
          "Translating all words"
        ],
        "explanation": "POS tagging labels words as noun, verb, adjective, and so on."
      },
      {
        "id": "full-review-29",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which POS tag is commonly used for adjectives in Penn Treebank-style tags?",
        "answer": "JJ",
        "wrong": [
          "NN",
          "VB",
          "IN"
        ],
        "explanation": "JJ marks adjectives."
      },
      {
        "id": "full-review-30",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which POS tagging technique uses hand-crafted linguistic rules?",
        "answer": "Rule-Based Tagging",
        "wrong": [
          "Statistical Tagging",
          "Neural Tagging",
          "Masked Modeling"
        ],
        "explanation": "Rule-based tagging depends on rules and dictionary lookups."
      },
      {
        "id": "full-review-31",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which statistical POS models were mentioned in the slides?",
        "answer": "HMMs and CRFs",
        "wrong": [
          "GPT and BERT only",
          "Kneser-Ney and Backoff",
          "TF-IDF and LSA only"
        ],
        "explanation": "The statistical tagging slide mentions Hidden Markov Models and Conditional Random Fields."
      },
      {
        "id": "full-review-32",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which neural model reads sequences in both directions for better context?",
        "answer": "Bi-LSTM",
        "wrong": [
          "Unigram",
          "Porter Stemmer",
          "Laplace Model"
        ],
        "explanation": "Bi-LSTM uses forward and backward sequence information."
      },
      {
        "id": "full-review-33",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is the smallest meaning-bearing unit in language?",
        "answer": "Morpheme",
        "wrong": [
          "Token only",
          "Corpus",
          "Trigram"
        ],
        "explanation": "A morpheme is the smallest unit that carries meaning."
      },
      {
        "id": "full-review-34",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What type of morpheme is 'un-' in 'unhappy'?",
        "answer": "Prefix",
        "wrong": [
          "Suffix",
          "Root",
          "Corpus"
        ],
        "explanation": "A prefix attaches before the root."
      },
      {
        "id": "full-review-35",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which morphological process changes tense, number, or grammatical form?",
        "answer": "Inflection",
        "wrong": [
          "Derivation",
          "NER",
          "Interpolation"
        ],
        "explanation": "Inflection changes grammatical features like number or tense."
      },
      {
        "id": "full-review-36",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which morphological process creates a new word or semantic shift?",
        "answer": "Derivation",
        "wrong": [
          "Inflection",
          "Lowercasing",
          "Parsing"
        ],
        "explanation": "Derivation can create new words such as happy -> unhappy."
      },
      {
        "id": "full-review-37",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which method may produce non-words because it trims by rules?",
        "answer": "Stemming",
        "wrong": [
          "Lemmatization",
          "NER",
          "Dependency Parsing"
        ],
        "explanation": "Stemming is fast but can produce invalid forms."
      },
      {
        "id": "full-review-38",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which method uses WordNet Lemmatizer as an example tool?",
        "answer": "Lemmatization",
        "wrong": [
          "Punctuation Removal",
          "Backoff",
          "NER"
        ],
        "explanation": "The slides list WordNet Lemmatizer under lemmatization."
      },
      {
        "id": "full-review-39",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What does a language model predict?",
        "answer": "How likely a sentence or next word is",
        "wrong": [
          "Only speaker age",
          "Only punctuation location",
          "Only HTML tags"
        ],
        "explanation": "Language models estimate sentence naturalness and next-word probabilities."
      },
      {
        "id": "full-review-40",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is a bigram?",
        "answer": "A two-word sequence",
        "wrong": [
          "A one-word sequence",
          "A three-word sequence",
          "A whole document"
        ],
        "explanation": "A bigram contains two words."
      },
      {
        "id": "full-review-41",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is a trigram?",
        "answer": "A three-word sequence",
        "wrong": [
          "A two-character alphabet",
          "A POS tag only",
          "A full parse tree"
        ],
        "explanation": "A trigram contains three words."
      },
      {
        "id": "full-review-42",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is the main limitation of unseen n-grams?",
        "answer": "They can receive zero probability",
        "wrong": [
          "They always improve probability",
          "They create perfect translations",
          "They remove all ambiguity"
        ],
        "explanation": "Unseen combinations cause the zero-probability problem."
      },
      {
        "id": "full-review-43",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is smoothing used for?",
        "answer": "Handling zero probabilities in n-gram models",
        "wrong": [
          "Turning speech into sound waves",
          "Replacing all parsing",
          "Deleting all stop words"
        ],
        "explanation": "Smoothing assigns non-zero probabilities to unseen n-grams."
      },
      {
        "id": "full-review-44",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which smoothing method adds 1 to all counts?",
        "answer": "Laplace smoothing",
        "wrong": [
          "Good-Turing smoothing",
          "Kneser-Ney smoothing",
          "Backoff"
        ],
        "explanation": "Laplace or add-one smoothing adds 1 to every count."
      },
      {
        "id": "full-review-45",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What is Add-k smoothing?",
        "answer": "Adding a small value k such as 0.1 to counts",
        "wrong": [
          "Always adding exactly 1",
          "Deleting rare events",
          "Using only trigrams"
        ],
        "explanation": "Add-k generalizes add-one smoothing with a smaller constant."
      },
      {
        "id": "full-review-46",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which smoothing method looks at how often rare events occur?",
        "answer": "Good-Turing",
        "wrong": [
          "Lowercasing",
          "Chunking",
          "POS Tagging"
        ],
        "explanation": "Good-Turing adjusts counts based on rare event frequencies."
      },
      {
        "id": "full-review-47",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which smoothing method considers the number of unique contexts a word appears in?",
        "answer": "Kneser-Ney",
        "wrong": [
          "Laplace only",
          "Stemming",
          "Rule-based tagging"
        ],
        "explanation": "Kneser-Ney uses continuation or context diversity intuition."
      },
      {
        "id": "full-review-48",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What does backoff do when a trigram is unseen?",
        "answer": "Uses lower-order n-grams such as bigrams or unigrams",
        "wrong": [
          "Assigns every word POS tag NN",
          "Deletes the sentence",
          "Translates the sentence"
        ],
        "explanation": "Backoff uses what it knows at lower n-gram orders."
      },
      {
        "id": "full-review-49",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "What does interpolation do?",
        "answer": "Blends unigram, bigram, and trigram probabilities with weights",
        "wrong": [
          "Chooses only the highest-order n-gram",
          "Removes all rare words",
          "Builds a parse tree"
        ],
        "explanation": "Interpolation combines different n-gram levels."
      },
      {
        "id": "full-review-50",
        "source": "Full Review",
        "set": "full-review",
        "tag": "Full Review",
        "prompt": "Which statement correctly compares GPT and BERT?",
        "answer": "GPT is decoder-based for next-word generation, while BERT is encoder-based and bidirectional",
        "wrong": [
          "GPT is a smoothing method, while BERT is a stemming algorithm",
          "GPT only removes punctuation, while BERT only removes stop words",
          "GPT is a topic model, while BERT is a dictionary"
        ],
        "explanation": "Both are Transformer-based LLMs, but GPT is decoder-style generation and BERT is encoder-style bidirectional understanding."
      },
      {
        "id": "final-topic-1",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "What is a Hidden Markov Model in NLP?",
        "answer": "A statistical sequence model with hidden states that generate observable words",
        "wrong": [
          "A dictionary of word roots",
          "A rule for removing punctuation",
          "A vector-only sentiment score"
        ],
        "explanation": "HMMs model hidden label sequences behind observed words."
      },
      {
        "id": "final-topic-2",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "In an HMM for POS tagging, what are the hidden states?",
        "answer": "The labels or tags such as NOUN, VERB, or named-entity labels",
        "wrong": [
          "The raw words in the sentence",
          "The punctuation marks only",
          "The final accuracy score"
        ],
        "explanation": "The states are hidden labels; the words are observations."
      },
      {
        "id": "final-topic-3",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "In an HMM, what are observations?",
        "answer": "The actual words or tokens that the model sees",
        "wrong": [
          "The hidden tag sequence",
          "The final model report",
          "The training/test split ratio"
        ],
        "explanation": "Observations are the visible sequence, such as words in a sentence."
      },
      {
        "id": "final-topic-4",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "What does a transition probability describe in an HMM?",
        "answer": "The likelihood of moving from one hidden state to another",
        "wrong": [
          "The likelihood of deleting a stop word",
          "The vector size of an embedding",
          "The sentiment label of a review"
        ],
        "explanation": "Transitions model state-to-state movement."
      },
      {
        "id": "final-topic-5",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "What does an emission probability describe in an HMM?",
        "answer": "The likelihood that a hidden state emits a particular observed word",
        "wrong": [
          "The chance a model uses a GPU",
          "The number of documents in a corpus",
          "The ratio of train to test data"
        ],
        "explanation": "Emissions connect hidden states to visible words."
      },
      {
        "id": "final-topic-6",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "Which algorithm is commonly used to decode the most probable state sequence in an HMM?",
        "answer": "Viterbi algorithm",
        "wrong": [
          "K-means clustering",
          "Laplace smoothing",
          "Byte-pair encoding"
        ],
        "explanation": "Viterbi finds the most likely hidden-state path for an observation sequence."
      },
      {
        "id": "final-topic-7",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "HMM",
        "prompt": "Why are HMMs useful for POS tagging and NER?",
        "answer": "They model language as a sequence where each label depends on context",
        "wrong": [
          "They remove the need for labeled data in every case",
          "They store only one-hot word IDs",
          "They translate text automatically"
        ],
        "explanation": "POS tagging and NER are sequence-labeling tasks."
      },
      {
        "id": "final-topic-8",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Word Embeddings",
        "prompt": "What are word embeddings?",
        "answer": "Dense vector representations that capture word meaning and similarity",
        "wrong": [
          "Lists of punctuation marks",
          "Only alphabetical sorting rules",
          "Manual grammar trees for sentences"
        ],
        "explanation": "Embeddings represent words in a continuous vector space."
      },
      {
        "id": "final-topic-9",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Word Embeddings",
        "prompt": "Why are embeddings more useful than simple one-hot vectors?",
        "answer": "They preserve semantic relationships between words",
        "wrong": [
          "They always require no training data",
          "They remove grammar from text",
          "They make every word equally unrelated"
        ],
        "explanation": "Embeddings can place similar words close together in vector space."
      },
      {
        "id": "final-topic-10",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Word2Vec",
        "prompt": "What does CBOW do in Word2Vec?",
        "answer": "Predicts a target word from surrounding context words",
        "wrong": [
          "Predicts context words from one target word",
          "Counts punctuation frequency only",
          "Chooses sentiment labels manually"
        ],
        "explanation": "CBOW stands for Continuous Bag of Words and uses context to predict the center word."
      },
      {
        "id": "final-topic-11",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Word2Vec",
        "prompt": "What does Skip-gram do in Word2Vec?",
        "answer": "Predicts surrounding context words from a target word",
        "wrong": [
          "Predicts a target word from all context words",
          "Deletes all rare words",
          "Builds only parse trees"
        ],
        "explanation": "Skip-gram reverses CBOW's direction."
      },
      {
        "id": "final-topic-12",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "GloVe",
        "prompt": "What is GloVe based on?",
        "answer": "Global word co-occurrence statistics",
        "wrong": [
          "Only hand-written grammar rules",
          "Only local spelling edits",
          "Only punctuation removal"
        ],
        "explanation": "GloVe learns vectors from global co-occurrence patterns."
      },
      {
        "id": "final-topic-13",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Word Embeddings",
        "prompt": "In word embeddings, what does context mean?",
        "answer": "The surrounding words or sentence where a word appears",
        "wrong": [
          "The file extension of a dataset",
          "The color of a chart",
          "The number of CPU cores"
        ],
        "explanation": "Context helps determine a word's meaning."
      },
      {
        "id": "final-topic-14",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Analysis",
        "prompt": "What does sentiment analysis identify?",
        "answer": "Opinion polarity or emotion in text",
        "wrong": [
          "Only the POS tag of each word",
          "Only the hidden Markov states",
          "Only named locations"
        ],
        "explanation": "Sentiment analysis classifies attitudes such as positive, negative, or neutral."
      },
      {
        "id": "final-topic-15",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Analysis",
        "prompt": "What is opinion mining closely related to?",
        "answer": "Extracting subjective opinions from text",
        "wrong": [
          "Converting vectors back to images",
          "Removing all syntax",
          "Sorting tokens alphabetically"
        ],
        "explanation": "Opinion mining focuses on opinions, attitudes, and subjective content."
      },
      {
        "id": "final-topic-16",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Workflow",
        "prompt": "What is the first step in a typical sentiment-analysis methodology?",
        "answer": "Data gathering",
        "wrong": [
          "Model deployment",
          "Result interpretation",
          "Final report formatting"
        ],
        "explanation": "You first collect the text data to analyze."
      },
      {
        "id": "final-topic-17",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Workflow",
        "prompt": "What does data aggregation do in a sentiment-analysis project?",
        "answer": "Combines collected data from relevant sources",
        "wrong": [
          "Assigns POS tags to a single word",
          "Chooses the Viterbi path",
          "Creates only word embeddings"
        ],
        "explanation": "Aggregation gathers and combines the available data."
      },
      {
        "id": "final-topic-18",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Workflow",
        "prompt": "What is data preprocessing for sentiment analysis?",
        "answer": "Cleaning and preparing raw text for modeling",
        "wrong": [
          "Writing the final reflection only",
          "Choosing hidden states only",
          "Publishing a web page"
        ],
        "explanation": "Preprocessing may include cleaning, normalization, tokenization, and noise removal."
      },
      {
        "id": "final-topic-19",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Workflow",
        "prompt": "What is sentiment labeling?",
        "answer": "Assigning sentiment classes such as positive, negative, or neutral",
        "wrong": [
          "Turning words into hidden states only",
          "Deleting every adjective",
          "Ranking algorithms by Big-O"
        ],
        "explanation": "Labels are needed for supervised sentiment models."
      },
      {
        "id": "final-topic-20",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Feature Extraction",
        "prompt": "What does feature extraction or vectorization do?",
        "answer": "Transforms text into numerical features a model can use",
        "wrong": [
          "Translates every sentence into French",
          "Marks only line breaks",
          "Removes the need for evaluation"
        ],
        "explanation": "Machine learning models need numerical representations of text."
      },
      {
        "id": "final-topic-21",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "Why split a dataset into training and testing data?",
        "answer": "To train on one portion and evaluate on unseen examples",
        "wrong": [
          "To make every review positive",
          "To remove all named entities",
          "To avoid model evaluation"
        ],
        "explanation": "A test set checks whether the model generalizes."
      },
      {
        "id": "final-topic-22",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Training",
        "prompt": "What happens during model training?",
        "answer": "The model learns patterns from labeled data",
        "wrong": [
          "The model deletes all observations",
          "The dataset is hidden from the algorithm forever",
          "Only a report is formatted"
        ],
        "explanation": "Training fits model parameters to data."
      },
      {
        "id": "final-topic-23",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "What happens during model testing and evaluation?",
        "answer": "Performance is measured on held-out or unseen data",
        "wrong": [
          "Every hidden state is manually typed",
          "Only the title slide is checked",
          "The text is converted to audio only"
        ],
        "explanation": "Evaluation checks model quality using metrics and examples the model did not train on."
      },
      {
        "id": "final-topic-24",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Workflow",
        "prompt": "Which deliverable usually stores labeled and cleaned sentiment data?",
        "answer": "A CSV dataset",
        "wrong": [
          "A router table",
          "A cache-coherency log",
          "A syntax-only tree image"
        ],
        "explanation": "The methodology notes list a labeled and cleaned dataset as a CSV deliverable."
      },
      {
        "id": "final-topic-25",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "What is the purpose of a model evaluation report?",
        "answer": "To document model performance, testing results, and interpretation",
        "wrong": [
          "To hide model errors",
          "To replace the dataset",
          "To avoid preprocessing"
        ],
        "explanation": "Evaluation reports explain how well the sentiment model performed."
      },
      {
        "id": "final-topic-26",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "Which metric measures the proportion of all predictions that were correct?",
        "answer": "Accuracy",
        "wrong": [
          "Emission probability",
          "Context window",
          "Stop-word rate"
        ],
        "explanation": "Accuracy is correct predictions divided by total predictions."
      },
      {
        "id": "final-topic-27",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "Which metric is especially useful when false positives matter?",
        "answer": "Precision",
        "wrong": [
          "Transition probability",
          "CBOW",
          "Discourse"
        ],
        "explanation": "Precision asks how many predicted positives were actually positive."
      },
      {
        "id": "final-topic-28",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "Which metric is especially useful when false negatives matter?",
        "answer": "Recall",
        "wrong": [
          "GloVe",
          "Syntax",
          "Tokenization"
        ],
        "explanation": "Recall asks how many actual positives were found."
      },
      {
        "id": "final-topic-29",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Model Evaluation",
        "prompt": "What does F1 score balance?",
        "answer": "Precision and recall",
        "wrong": [
          "Transition and emission probabilities",
          "Syntax and punctuation",
          "CBOW and dataset splitting only"
        ],
        "explanation": "F1 is the harmonic mean of precision and recall."
      },
      {
        "id": "final-topic-30",
        "source": "Final Topic Drill",
        "set": "Final Topics",
        "tag": "Sentiment Workflow",
        "prompt": "What is result interpretation and reflection for?",
        "answer": "Explaining what the model results mean and what can be improved",
        "wrong": [
          "Skipping all testing",
          "Replacing NLP tools with hardware",
          "Manually assigning every hidden state"
        ],
        "explanation": "The final workflow step turns metrics into insight and improvement plans."
      }
    ]
  },
  "quizModes": [
    {
      "id": "quiz1",
      "title": "Quiz 1",
      "detail": "Uploaded Quiz 1 question set with shuffled choices.",
      "bank": "quiz1"
    },
    {
      "id": "fullReview",
      "title": "Prelim Full Review 50",
      "detail": "The original live-page full review bank.",
      "bank": "fullReview"
    },
    {
      "id": "finalTopics",
      "title": "Final Topic Drill",
      "detail": "HMM, embeddings, and sentiment-analysis methodology.",
      "bank": "finalTopics"
    },
    {
      "id": "everything",
      "title": "Combine Quiz of Everything",
      "detail": "Prelim full review plus final-topic drill.",
      "bank": "everything"
    },
    {
      "id": "mixed30",
      "title": "Quick Mixed 30",
      "detail": "A shorter randomized drill from the everything bank.",
      "bank": "everything",
      "limit": 30
    }
  ],
  "quizCounts": {
    "quiz1": 20,
    "fullReview": 50,
    "finalTopics": 30,
    "everything": 80
  }
};
