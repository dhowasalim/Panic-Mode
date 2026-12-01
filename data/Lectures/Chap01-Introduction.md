# Chap01 - Introduction

## Slide 1: Chapter 1.
- Introduction

## Slide 2: Outline
- What Is Data Mining?
- Data Mining: An Essential Step in Knowledge Discovery
- Diversity of Data Types for Data Mining
- Mining Various Kinds of Knowledge
- Data Mining: Confluence of Multiple Disciplines
- Data Mining and Applications
- Data Mining and Society
- Summary

## Slide 3: What Is Data Mining?
- We live in a world where vast amounts of data are generated constantly and rapidly
- Data mining is the process of discovering interesting patterns, models and other kinds of knowledge in large data sets
- “Data mining”: a misnomer? It should be “knowledge mining from data”
- Other terms: Knowledge mining from data, KDD (Knowledge Discovery from Data), pattern discovery, knowledge extraction, data analytics, information harvesting
- Data mining is a young, dynamic, and promising field
- Example: Data mining turns a large collection of data into knowledge
- Google’s Flu Trends found a close relationship between the number of people who search for flu-related info. and the number of people who have flu symptoms
- It can estimate flu activity up to two weeks faster than traditional systems

## Slide 4: Data Mining: An Essential Step in Knowledge Discovery
- Knowledge Discovery Process
- Data preparation
- Data cleaning
- Data integration
- Data transformation
- Data selection
- Data mining
- Pattern/model evaluation
- Knowledge presentation

## Slide 5: Diversity of Data Types for Data Mining (I)
- Structured vs. unstructured data
- Structured: uniform, record- or table-like structures, defined by data dictionaries, with a fixed set of attributes, each with a fixed set of value ranges and semantic meaning
- Ex. Data stored in relational databases, data cubes, data matrices, and many data warehouses
- Semi-structured: allow a data object to contain a set value, a small set of heterogeneous typed values, or nested structures, or to allow the structure of objects or sub-objects to be defined flexibly and dynamically
- Data having certain structures with clearly defined semantic meaning, such as transactional data set, sequence data set (e.g., time-series data, gene or protein data, or Weblog data)
- Graph or network data: A more sophisticated type of semi-structured data set
- Unstructured data: text data and multimedia (e.g., audio, image, video) data
- The real-world data can often be a mixture of structured, semi-structured data and unstructured data

## Slide 6: Diversity of Data Types for Data Mining (II)
- Data associated with different applications
- Different applications: use different data sets and require different data analysis methods
- Sequence data: Biological sequences vs. shopping transaction sequences
- Time-series: ordered set of numerical values with equal time interval
- Spatial, temporal and spatiotemporal data
- Graph and network data: Social networks, computer communication networks, biological networks, and information networks may carry rather different semantics
- On the same data set, finding different kinds of patterns: require different mining methods
- Ex. software programs: finding plagiarized modules vs. finding copy-and-paste bugs
- Stored vs. streaming data
- Stored data: Finite, stored in various kinds of large data repositories
- Streaming data (e.g., video surveillance or remote sensing): Dynamic, constantly coming, infinite, real-time response―posing challenges on effective data mining

## Slide 7: Mining Various Kinds of Knowledge
- Multidimensional Data Summarization
- Mining Frequent Patterns, Associations, and Correlations
- Classification and Regression for Predictive Analysis
- Cluster Analysis
- Deep Learning
- Outlier Analysis
- Are All Mining Results Interesting?

## Slide 8: Multidimensional Data Summarization
- Information integration and data warehouse construction
- Data cleaning, transformation, integration, and multidimensional data model
- Data cube technology
- Scalable methods for computing (i.e., materializing) multidimensional aggregates
- OLAP (online analytical processing)
- Multidimensional concept description: Characterization and discrimination
- Generalize, summarize, and contrast data characteristics, e.g., dry vs. wet region
Notes: A data cube is a multi-dimensional array of values OLAP is how users interactively explore the multidimensional data. Here we're using the multidimensional data to describe and compare groups. Characterisation = "What is this group generally like?" For example: What are the characteristics of high-performing employees? Discrimination = "How is this group different from another group?" For example: How are high-performing employees different from low-performing employees?

## Slide 9: Pattern Discovery: Mining Frequent Patterns, Associations, and Correlations
- Frequent patterns (or frequent itemsets)
- What items are frequently purchased together in your Walmart?
- Association and Correlation Analysis
- A typical association rule
- Diaper  Beer [0.5%, 75%] (support, confidence)
- Are strongly associated items also strongly correlated?
- How to mine such patterns and rules efficiently in large datasets?
- How to use such patterns for classification, clustering, and other applications?
Notes: Association is a broad, general term meaning two variables are related or dependent, while correlation specifically measures the strength and direction. An association rule says: When X occurs, Y also tends to occur. So here: Diaper → Beer means customers who buy diapers also tend to buy beer. The two numbers tell us how common and how reliable this pattern is: Support = 0.5%: Out of all transactions, 0.5% contain both diapers and beer. Confidence = 75%: Out of the transactions that contain diapers, 75% also contain beer. Support asks: "How common is this combination overall?"Confidence asks: "If X happens, how often does Y also happen?” Strong association does not necessarily mean strong correlation.

## Slide 10: Classification and Regression for Predictive Analysis
- Classification and label prediction
- Construct models (functions) based on some training examples
- Describe and distinguish classes or concepts for future prediction
- Ex. 1. Classify countries based on (climate)
- Ex. 2. Classify cars based on (gas mileage)
- Predict some unknown class labels
- Typical methods
- Decision trees, naïve Bayesian classification, support vector machines, neural networks, rule-based classification, pattern-based classification, logistic regression, …
- Typical applications:
- Credit card fraud detection, direct marketing, classifying stars, diseases, web-pages, …

## Slide 11: Cluster Analysis
- Unsupervised learning (i.e., Class label is unknown)
- Group data to form new categories (i.e., clusters), e.g., cluster houses to find distribution patterns
- Principle: Maximizing intra-class similarity & minimizing interclass similarity
- Many methods and applications

## Slide 12: Deep Learning
- Deep learning: A fast expanding dynamic frontier in machine learning
- Deep learning has developed various neural network architectures
- Feed-forward neural networks
- Convolutional neural networks
- Recurrent neural networks
- Graph neural networks
- Transformer
- Deep learning has broad applications in computer vision, natural language processing, machine translation, social network analysis, and so on
- Deep learning has been reshaping a variety of data mining tasks
- Ex. classification, clustering, outlier detection, and reinforcement learning

## Slide 13: Outlier Analysis
- Outlier analysis
- Outlier: A data object that does not comply with the general behavior of the data
- Noise or exception?―One person’s garbage could be another person’s treasure
- Methods: by product of clustering or regression analysis, …
- Useful in fraud detection, rare events analysis

## Slide 14: Other Data Mining Functions: Time and Ordering: Sequential Pattern, Trend and Evolution Analysis
- Sequence, trend and evolution analysis
- Trend, time-series, and deviation analysis
- e.g., regression and value prediction
- Sequential pattern mining
- e.g., buy digital camera, then buy large memory cards
- Periodicity analysis
- Motifs and biological sequence analysis
- Approximate and consecutive motifs
- Similarity-based analysis
- Mining data streams
- Ordered, time-varying, potentially infinite, data streams

## Slide 15: Other Data Mining Functions: Structure and Network Analysis
- Graph mining
- Finding frequent subgraphs (e.g., chemical compounds), trees (XML), substructures (web fragments)
- Information network analysis
- Social networks: actors (objects, nodes) and relationships (edges)
- e.g., author networks in CS, terrorist networks
- Multiple heterogeneous networks
- A person could be multiple information networks: friends, family, classmates, …
- Links carry a lot of semantic information: Link mining
- Web mining
- Web is a big information network: from PageRank to Google
- Analysis of Web information networks
- Web community discovery, opinion mining, usage mining, …
Notes: Graph mining can discover structures or parts of structures that repeatedly occur in complex data. The structure can come from different domains: Chemical compounds → graphsXML documents → treesWeb pages → structured fragments Heterogeneous means the same objects can have different types of relationships Community discovery → finding groups with similar interests Opinion mining → analysing people's opinions/reviews Usage mining → analysing how users interact with websites

## Slide 16: Evaluation of Knowledge
- Are all mined knowledge interesting?
- One can mine tremendous amount of “patterns”
- Some may fit only certain dimension space (time, location, …)
- Some may not be representative, may be transient, …
- Evaluation of mined knowledge → directly mining only interesting knowledge?
- Descriptive vs. predictive
- Coverage
- Typicality vs. novelty
- Accuracy
- Timeliness
- …
Notes: Data mining can discover a huge number of patterns, but not every pattern is useful or meaningful. Therefore, we need to evaluate the knowledge we discover. The goal of data mining isn't just to find patterns. We want to find patterns that are interesting, useful, and reliable. Transient means temporary. For example, searches for a football team suddenly increase during a major tournament. That's a real pattern, but it may disappear a week later. These are different criteria we might consider when deciding whether discovered knowledge is interesting or useful. Descriptive vs. predictive Ask what kind of knowledge we've discovered. Descriptive: tells us what is happening or what patterns exist. "Customers who buy X often buy Y." Predictive: helps predict something we don't know. "Based on this customer's previous purchases, they are likely to buy Y.” Coverage How much of our data does this pattern apply to? A pattern applying to 50,000 customers might be more useful than one applying to only 3 customers. Typicality vs. novelty This is basically: Is the discovered pattern something we already expect, or is it surprising/new? For example: "People who buy printers often buy printer ink." Very typical. Probably not very interesting. But: "People who buy Product A unexpectedly tend to buy Product Z." That might be novel and therefore worth investigating. novel doesn't automatically mean useful—it just makes the pattern potentially interesting. Accuracy How reliable or correct is the discovered knowledge? Timeliness Is this knowledge still relevant now? Data mining is not simply about discovering as many patterns as possible. We need to evaluate those patterns. Does the pattern apply to enough data? Is it accurate? Is it new or obvious? Is it still relevant? Ultimately, we want to identify knowledge that is useful rather than overwhelm the user with every pattern the algorithm can find

## Slide 17: Data Mining: Confluence of Multiple Disciplines
Notes: Confluence means a coming together or merging of two or more things into one

## Slide 18: Why Confluence of Multiple Disciplines?
- Tremendous amount of data
- Algorithms must be scalable to handle big data
- High-dimensionality of data
- Micro-array may have tens of thousands of dimensions
- High complexity of data
- Data streams and sensor data
- Time-series data, temporal data, sequence data
- Structure data, graphs, social and information networks
- Spatial, spatiotemporal, multimedia, text and Web data
- Software programs, scientific simulations
- New and sophisticated applications
Notes: Data mining need knowledge and techniques from multiple disciplines because modern data is too large, too complex, and comes in too many different forms for one set of techniques to handle everything. A scalable algorithm continues to work efficiently as the amount of data increases. For example, an algorithm that works well with 1,000 records but takes several days with 100 million records isn't very useful for big data. This is one reason data mining draws from databases, algorithms, distributed computing, etc. Having many records is one challenge. Having many features describing each record is another challenge. So: Large data → lots of rows High-dimensional data → lots of columns/features Even software and simulations can generate data that we want to analyse. For example, a scientific simulation might generate millions of measurements. Data-mining techniques can help scientists identify useful patterns in those results. Finally, as technology develops, we're asking data mining to solve increasingly complicated problems. For example: Fraud detection, recommendation systems, medical analysis, social-network analysis, autonomous systems, cybersecurity, etc. Why is data mining a combination of multiple disciplines? Because today's data presents different challenges. We have huge amounts of data, datasets with thousands of features, and complex types of data such as text, images, networks, locations and continuous sensor streams. No single technique can handle all these problems, so data mining draws on ideas from databases, statistics, machine learning, algorithms and other fields Volume = how many data points/records we have.Dimensionality = how many features describe each data point.Complexity = the structure/type and relationships within the data.

## Slide 19: Data Mining and Applications
- Web page analysis: classification, clustering, ranking
- Collaborative analysis & recommender systems
- Basket data analysis to targeted marketing
- Biological and medical data analysis
- Data mining and software engineering
- Data mining and text analysis
- Data mining and social and information network analysis
- Built-in (invisible data mining) functions in Google, Microsoft, LinkedIn, Meta, …
- Major dedicated data mining systems/tools
- SAS, MS SQL-Server Analysis Manager, Oracle Data Mining Tools)
Notes: Invisible data mining means that many systems use data mining behind the scenes, even though the user doesn't explicitly know that data mining is happening. For example: Google: analyses searches and behaviour to rank or personalise results. LinkedIn: analyses profiles and connections to recommend people, jobs, or content. Meta: analyses user behaviour to recommend posts, advertisements, friends, etc.

## Slide 20: Data Mining and Society
- Data mining technology may benefit society
- Ex.: Help scientific discovery, business management, economy recovery, and security protection (e.g., the real-time discovery of intruders and cyberattacks)
- Need to guard against the misuse of data mining
- Data mining also poses the risk of unintentionally disclosing some confidential business or government information and disclosing an individual’s personal information
- Studies on data security in data mining and privacy-preserving data publishing and data mining are important, ongoing research theme
- The philosophy is to observe data sensitivity and preserve data security and people’s privacy while performing successful data mining
- These and other related issues will be discussed throughout the book

## Slide 21: Summary
- Data mining: Discovering interesting patterns and knowledge from massive amounts of data
- A KDD process includes data cleaning, data integration, data selection, transformation, data mining, pattern evaluation, and knowledge presentation
- Different data mining method on a wide variety of data
- Data mining functionalities: summarization, pattern discovery, classification, clustering, deep learning, outlier analysis, trend and outlier analysis, …
- Data mining is a confluence of multiple disciplines
- Data mining has broad applications
- Promote secure data mining to benefit society
