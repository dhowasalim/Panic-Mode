# Chap03 - Data Warehousing and OLAP

## Slide 1: Chapter 3:
- Data Warehousing and Analytical Processing

## Slide 2: Outline
- Data warehouse
- Data warehouse modeling: schema and measures
- OLAP operations

## Slide 3: Outline
- Data warehouse
- Data warehouse: what and why?
- Architecture of data warehouses: enterprise data warehouses and data marts
- Data lakes
- Data warehouse modeling: schema and measures
- OLAP operations

## Slide 4: What is a Data Warehouse? A Practitioners Viewpoint
- “A data warehouse is simply a single, complete, and consistent store of data obtained from a variety of sources and made available to end users in a way they can understand and use it in a business context.”
- -- Barry Devlin, IBM Consultant

## Slide 5: What is a Data Warehouse?
- Defined in many different ways, but not rigorously
- A decision support database that is maintained separately from the organization’s operational database
- Support information processing by providing a solid platform of consolidated, historical data for analysis
- “A data warehouse is a subject-oriented, integrated, time-variant, and nonvolatile collection of data in support of management’s decision-making process.”—W. H. Inmon
- Data warehousing:
- The process of constructing and using data warehouses
Notes: More often than not, data in organizations are recorded at the operational level. For example, an e-commerce company often records the details of customer transactions in a table, the information about customers in another table, and the particulars about product suppliers Operational data are mainly concerned about individual business functionings, such as a purchase transaction, the registration of a new customer, and the shipment of a batch of products to a store. At the same time, business analysts and executives often focus on historical, current, and predictive views of business operations instead of individual transaction details For example, a business analyst in an e-commerce company may want to investigate the categories of customers, such as their demographical groups, who spent the most last month Computing answers to such analytic questions is often time and resource consuming, since it has to join multiple data tables and conduct a large number of group-by aggregation operations, and thus needs exclusive access to the data. To address the gap between business operations and analysis, data warehousing provides architectures and tools for business analysts and executives to systematically organize, understand, and use their data to make strategic decisions

## Slide 6: Data Warehouse—Subject-Oriented
- Organized around major subjects, such as customer, product, sales
- Focusing on the modeling and analysis of data for decision makers, not on daily operations or transaction processing
- Provide a simple and concise view around particular subject issues by excluding data that are not useful in the decision support process
Notes: Subject-oriented: A data warehouse typically provides information on a topic (such as a sales inventory or supply chain) rather than company operations.

## Slide 7: Data Warehouse—Integrated
- Constructed by integrating multiple, heterogeneous data sources
- relational databases, flat files, on-line transaction records
- Data cleaning and data integration techniques are applied.
- Ensure consistency in naming conventions, encoding structures, attribute measures, etc. among different data sources
- Ex. Hotel price: differences on currency, tax, breakfast covered, and parking
- When data is moved to the warehouse, it is converted
Notes: flat files like text or csv files Encoding structures: One system stores Female as "F", another as "Female", another as 1 → standardise the representation. Integration doesn't just mean putting data from different sources together. It means putting them together and resolving their differences so that the warehouse has a consistent representation of the data.

## Slide 8: Data Warehouse—Time Variant
- The time horizon for the data warehouse is significantly longer than that of operational systems
- Operational database: current value data
- Data warehouse data: provide information from a historical perspective (e.g., past 5-10 years)
- Every key structure in the data warehouse
- Contains an element of time, explicitly or implicitly
- But the key of operational data may or may not contain “time element”
Notes: This means that data warehouses store data over a much longer period of time compared to operational databases. In a data warehouse, a sales fact table might have a composite key that includes product ID, customer ID, and time period. This allows for analyzing sales data by product, customer, and time. In an operational database, the sales table might only have a unique transaction ID as the key, without a specific time element. Implicit time: The time element is not directly included in the key structure but can be inferred from other attributes. Example: A sales table might have a "transaction_date" column, which implicitly indicates the time of the sale. Even if this column is not part of the primary key, it can be used to filter and analyze data based on time.

## Slide 9: Data Warehouse—Nonvolatile
- Independence
- A physically separate store of data transformed from the operational environment
- Static: Operational update of data does not occur in the data warehouse environment
- Does not require transaction processing, recovery, and concurrency control mechanisms
- Requires only two operations in data accessing:
- initial loading of data and access of data
Notes: A data warehouse is mainly used for reading and analysis, while an operational database is constantly handling transactions. Because of that, a warehouse generally needs less emphasis on these mechanisms. Transaction processing: Ensures a transaction is completed correctly. Recovery: If the system crashes halfway through a transaction, the database needs mechanisms to recover to a correct state. Concurrency control: Many users may access/change the same data simultaneously. The database must prevent their transactions from interfering with each other.

## Slide 10: OLTP vs. OLAP
- OLTP: Online transactional processing
- DBMS operations
- Query and transactional processing
- OLAP: Online analytical processing
- Data warehouse operations
- Drilling, slicing, dicing, etc.
- OLTP
- OLAP
- users
- clerk, IT professional
- knowledge worker
- function
- day to day operations
- decision support
- DB design
- application-oriented
- subject-oriented
- data
- current, up-to-date detailed, flat relational isolated
- historical, summarized, multidimensional integrated, consolidated
- usage
- repetitive
- ad-hoc
- access
- read/write index/hash on primary key
- lots of scans
- unit of work
- short, simple transaction
- complex query
- # records accessed
- tens
- millions
- #users
- thousands
- hundreds
- DB size
- 100MB-GB
- 100GB-TB
- metric
- transaction throughput
- query throughput, response time
Notes: The major task of traditional operational database systems is to perform online transaction processing (OLTP) Data warehouse systems serve business analysts and executives (in general, also known as knowledge workers) in the role of obtaining business insights and making decisions by organizing and presenting data in various perspectives in order to accommodate the diverse needs from different users. These systems are known as online analytical processing (OLAP) systems. Drill-down: change the level of detail.Slice: select one value from one dimension.Dice: select a subset across multiple dimensions. ---- “Isolated” means different systems may maintain their own separate databases “consolidation” means aggregation and summarization of data ---- Usage: OLTP → repetitive: The same operations happen repeatedly: place order, update customer, record payment, check inventory. OLAP → ad hoc: Queries are often different depending on what the analyst wants to investigate ---- A warehouse often performs large analytical queries that scan many rows to aggregate them: SUM(Sales) across millions of records. ---- Unit of work: This means how much data one typical operation works with. In OLTP, one unit of work is usually a small transaction, e.g. update one customer's order. In a warehouse, one analytical query may process thousands or millions of records, e.g. calculate average monthly sales for every branch over five years. ---- Metric: This means what we use to judge the system's performance. For OLTP, an important metric is often transaction throughput/response time—e.g. how many transactions can be processed per second. For a warehouse, it is typically query performance—e.g. how quickly can this complex analytical query over 100 million records return its result? ---- The major distinguishing features of OLTP and OLAP are as follows: • Users and system orientation: An OLTP system is transaction-oriented and is used for operation execution by clerks and clients. An OLAP system is business insight-oriented and is used for data summarization and analysis by knowledge workers, including managers, executives, and analysts. • Data contents: An OLTP system manages current data that are typically too detailed to be easily used for business decision making. An OLAP system manages large amounts of historic data, provides facilities for summarization and aggregation, and stores and manages information at different levels of granularity, such as weekly-monthly-annually. These features make data easier to be used for informed decision making. • Database design: An OLTP system usually adopts an entity-relationship (ER) data model and an application-oriented database design. An OLAP system typically adopts either a star model or a snowflake model and a subject-oriented database design. • View: An OLTP system focuses mainly on the current data within an enterprise or department, without referring to historic data or data in different organizations. In contrast, an OLAP system often spans multiple versions of a database schema, due to the evolutionary process of an organization. OLAP systems also deal with information that originates from different organizations, integrating information from many data stores. • Access patterns: The access patterns of an OLTP system consist mainly of short, atomic transactions, such as transferring an amount from one account to another. Such a system requires concurrency control and recovery mechanisms. However, accesses to OLAP systems are mostly read-only operations (because most data warehouses store historic rather than up-to-date information). Many accesses may be complex queries.

## Slide 11: Why a Separate Data Warehouse?
- High performance for both systems
- DBMS— tuned for OLTP: access methods, indexing, concurrency control, recovery
- Warehouse—tuned for OLAP: complex OLAP queries, multidimensional view, consolidation
- Different functions and different data:
- Missing data: Decision support requires historical data which operational DBs do not typically maintain
- Data consolidation: DS requires consolidation (aggregation, summarization) of data from heterogeneous sources
- Data quality: different sources typically use inconsistent data representations, codes and formats which have to be reconciled
- Note: There are more and more systems which perform OLAP analysis directly on relational databases
Notes: A major reason for a separation is to ensure the high performance of both systems. - An operational database is designed and tuned from known tasks and workloads like indexing and hashing using primary keys, searching for particular records, and optimizing “canned” queries, which are preprogrammed and frequently used queries in business. - OLAP queries, however, are often complex. They involve the computation of large data groups at summarized levels and may require the use of special data organization, access, and implementation methods based on multidimensional views. An operational database supports the concurrent processing of multiple transactions. Concurrency control and recovery mechanisms (e.g., locking and logging) are required to ensure the consistency and robustness of transactions. An OLAP query often needs read-only access of massive data records for summarization and aggregation. Concurrency control and recovery mechanisms, if applied for such OLAP operations, may seriously delay the execution of concurrent transactions and thus substantially reduce the throughput of an OLTP system.

## Slide 12: Data Warehouse: A Multi-Tiered Architecture
- Top Tier: Front-End Tools
- Middle Tier: OLAP Server
- Bottom Tier: Data Warehouse Server
- Data
Notes: A general three-tier architecture of data warehouses Two major data warehouse models: the enterprise warehouse and the data mart. Data warehouse represents organisation-wide data for analysisA data mart is a smaller, specialised part of a data warehouse designed for a particular department, business area, or purpose. The bottom level is a warehouse database server that is typically a main-stream database system, such as a relational database or a key-value store. Back-end tools and data extraction/transformation/ loading (ETL) utilities are used to feed data into the bottom tier from operational databases or other external sources (e.g., customer profile information provided by external partners). These tools and utilities perform data extraction, cleaning, and transformation, as well as load and refresh functions to update the data warehouse. This tier also contains a metadata repository, which stores information about the data warehouse and its contents. The middle tier is an OLAP server that is typically implemented using either a relational OLAP (ROLAP) model (i.e., an extended relational DBMS that maps operations on multidimensional data to standard relational operations) or a multidimensional OLAP (MOLAP) model (i.e., a special-purpose server that directly implements multidimensional data and operations). We will discuss OLAP servers in detail soon. The top tier is a front-end client layer, which contains tools for querying, reporting, visualization, analysis, and/or data mining, such as trend analysis and prediction.

## Slide 13: Extraction, Transformation, and Loading (ETL)
- Data extraction
- get data from multiple, heterogeneous, and external sources
- Data cleaning
- detect errors in the data and rectify them when possible
- Data transformation
- convert data from legacy or host format to warehouse format
- Load
- sort, summarize, consolidate, compute views, check integrity, and build indices and partitions
- Refresh
- propagate the updates from the data sources to the warehouse
Notes: MK 08.11.09 Former title: Data Warehouse Back-End Tools and Utilities In order to load and periodically refresh contents in data warehouses, typically data warehousing systems implement some ETL modules

## Slide 14: Metadata Repository
- Meta data is the data defining warehouse objects. It stores:
- Description of the structure of the data warehouse
- schema, view, dimensions, hierarchies, derived data, data mart locations and contents
- Operational meta-data
- data lineage (history of migrated data and transformation path), currency of data (active, archived, or purged), monitoring information (warehouse usage statistics, error reports, audit trails)
- The algorithms used for summarization
- The mapping from operational environment to the data warehouse
- Data related to system performance
- Business data
- business terms and definitions, ownership of data, charging policies
Notes: Description of the structure of the data warehouse: Information describing how the warehouse is organised. Hierarchies: Relationships between different levels of a dimension. For example: Day → Month → Quarter → Year, or City → Region → Country. Data mart locations and contents: Records where each data mart is stored and what data it contains. For example, the Sales data mart contains sales-related information and is stored on a particular server/database. Operational metadata: Information about the operation and maintenance of the warehouse. Currency of data: It records whether data is active (currently available), archived (older data stored separately), or purged (removed). Algorithms used for summarisation: Describes how detailed data is converted into summaries. For example, daily sales may be SUMmed to produce monthly sales, or individual prices may be AVGed to produce an average monthly price. Mapping from operational environment to the data warehouse: Describes where warehouse data came from and how it was transformed. For example:Operational DB: customer_no → Warehouse: Customer_IDor Gender: "Female"/"Male" → "F"/"M". Data related to system performance: Information used to understand how well the warehouse is performing, such as query execution times, loading times, storage usage, number of queries, or errors.

## Slide 15: Three Data Warehouse Models
- Enterprise warehouse
- Collects all of the information about subjects spanning the entire organization
- Data Mart
- A subset of corporate-wide data that is of value to a specific groups of users
- Its scope is confined to specific, selected groups, such as marketing data mart
- Independent vs. dependent (directly from warehouse) data mart
- Virtual warehouse
- A set of views over operational databases
- Only some of the possible summary views may be materialized
Notes: Enterprise warehouse: It typically contains detailed data and summarized data and can range in size from hundreds of gigabytes to terabytes or beyond. It requires extensive business modeling at the enterprise level and may take years to design and build. Data Mart: For example, a marketing data mart may confine its subjects to customer, item, marketing channel and sales. A risk control data mart may focus on customer credit, risk, and different types of frauds. Dependent: extracted directly from the central warehouse. Independent: has its own ETL A virtual warehouse: a logical layer that sits on top of operational databases. It doesn't store data physically, but rather provides a unified view of the data from multiple sources.

## Slide 16: Data Lake
- A data lake is a centralized repository storing all structured and unstructured data at any scale in an organization
- Data is stored as is, without having to first structure the data, and run different types of analytics—from dashboards and visualizations to big data processing, real-time analytics, and machine learning to guide better decision
Notes: a data lake is a single repository of all enterprise data in the natural format, such as relational data, semistructured data (e.g., XML, CSV, JSON), unstructured data (e.g., emails, PDF files), and even binary data (e.g., images, audio, video). More often than not, a data lake takes the form of object blocks or files and is hosted using a cloud-based or distributed data repository. A data lake often stores both raw data copies and transformed data. Many analytical tasks, such as reporting, visualization, analytics, and data mining, can be conducted on data lakes. - base of all data-related tasks now and in the future. - all data types - supports all users in the organization - data stored in a raw form and analysis can be done - faster insights as building the warehouse takes long time Data warehouses and data lakes represent two views on data analytics. Data warehouses are more top-down, structured, and centralized. In contrast, data lakes are more bottom-up, quick prototyping, and democratic.

## Slide 17: Data Lake - Layers of Storage
Notes: The layers of data storage in data lakes. Typically data lakes have a core storage layer, which stores raw and/or lightly processed data. Conceptually, a data lake has a storage layer as a single repository. In implementation, the data repository is still divided into multiple layers. Typically, the repository has three mandatory layers: raw data, cleansed data, and application data. Optionally, a standardized data layer and a sandbox layer may be added. The raw data layer: raw data is loaded in the native format. No data processing is conducted, such as cleansing, duplicate removing, or data transforming thus end users of data lakes should not be allowed to access to the raw data layer. Optionally, a data lake may have a standardized data layer on top of the raw data layer. The main objective of the standardized data layer is to facilitate high performance in data transferring and cleansing. For example, in the raw data layer, data are stored in its native format. In the standardized data layer, data may be transformed into some formats that are best for cleansing. The next layer is the cleansed data layer. At. this layer, data are cleansed and transformed. End users of data lakes are allowed to access data at this layer. The data at this layer is still relatively general-purpose data. Different users can take it and perform their own analyses. On top of the cleansed data layer is the application data layer, also known as the trusted layer, the secure layer, or the production layer. Business logics are implemented at this layer. Therefore, many applications, including those data mining and machine learning applications, can be built based on this layer. This layer takes that clean data and apply business rules/logic to make it ready for particular applications and analyses. In some organizations, data scientists and analysts may conduct experiments and find patterns and correlations. Their projects may enrich the data substantially and thus create new data. Such data may be stored at the optional sandbox data layer.

## Slide 18: Data Lake - Conceptual Architecture
Notes: The conceptual architecture of data lakes. What are the other important components in data lakes in addition to data storage? A data lake takes data from a wide spectrum of data repositories in an enterprise or an organization. Data from those data sources are loaded into the data lake through connectors in a continuous manner. Once data are ingested into a data lake, the data goes through the layers that we just discussed. End users, such as analysts and data scientists, can access data sets in data lakes, at the cleansed data layer and the upper layers. A major type of access is to discover the data sets that can be used to fulfill analytic tasks. These “data discovery” tasks are conducted through an enterprise search engine. For example, a data scientist designing a marketing campaign may want to find all data related to customers in industry section “electronics manufacturing.” Through the search engine, the data scientist may find data sets like purchase transactions from the operational databases, communication documents with those related customers, product categories of those customers crawled from the web, product reviews from social media, and product images and product availability data provided by those customers as external data. Clearly, without a data lake as a centralized data repository, the data scientist may have to spend a lot of time to find such data scattered in different departments of the enterprise and obtain access to those data sets. --- The data lake problem is that the raw names may be technical and difficult for a business user to understand. For example, the lake might contain fields such as: cust_id, txn_amt, txn_dt But a manager thinks in terms of: Customer, Sales Amount, Purchase Date. In order to facilitate better utility of data in data lakes, data models and dictionaries and business rules and dictionaries are employed as domain business knowledge bases for the enterprise search engine so that the search of data sets is business oriented instead of technical oriented. Data models and dictionaries: Describe what data exists, its structure, relationships, and meanings. For example, cust_id means Customer ID. Business rules and dictionaries: Define the organisation's terminology and rules. For example, "High-value customer" = customer whose annual purchases exceed 50,000 SAR. The search engine uses this knowledge so users can search using business concepts, rather than needing to know technical database names. So, instead of asking "Where is table X with column txn_amt?", a user can search for "customer sales" or "high-value customers.” --- Last, many applications can be built on top of the data services provided by data lakes through the corresponding application programming interfaces (APIs). Regular analytics and reporting services can also be developed and maintained accordingly. Once the data lake provides useful data, other software needs a way to request and use that data. That's where the APIs come in. An API acts as an interface between an application and the data services. For example: Data Lake → API → Sales Dashboard The dashboard could request: "Give me monthly sales by region."

## Slide 19: Data Lake - (Enterprise) Data Organization
- Structured data
- Unstructured data
- Unstructured data with schema
- Extraction
- Parsing
- Schema
- Schema inference
- Schema inference
- Import
- Analytics
- Data lake
Notes: The unstructured data is extracted from its original format. This might involve converting text files to structured data or extracting specific information from images or videos. Structured data is parsed to extract specific information. This might involve breaking down a text document into sentences or extracting numerical values from a table. The diagram shows how different types of enterprise data enter a data lake and are organised for analytics. Structured data → is parsed because it already has a clear structure, such as database tables with columns and data types. Unstructured data → useful information is extracted from it. For example, extracting text or attributes from documents, images, etc. Unstructured data with a schema → if its structure/schema is already known, it can be imported directly. Schema inference → the system examines the imported/extracted data and discovers its structure—e.g., what fields exist, their data types, and relationships. This gives structure to data that didn't originally have an explicit schema. The resulting schema helps organise and describe the data in the lake so it can ultimately be used for analytics.

## Slide 20: Data Lake Challenges
- Many data sets, hundreds of thousands and more
- Complicated queries: keyword queries, finding joinable data sets, finding features, …
- Core task in building data lake: meta data management
Notes: Data lake can become difficult to use because it contains huge numbers of datasets, often with unclear or technical descriptions The main challenges are: Huge number of datasets: With hundreds of thousands of datasets, simply finding the right data becomes difficult. Complicated searches: Users may need more than a simple search. For example: Keyword query: “Find datasets about homicide rates.” Finding joinable datasets: “Which other dataset can I combine with this one?” — e.g., both contain City_ID. Finding features: “Which datasets contain age, gender, or income?” Metadata management is therefore essential: Good metadata should explain what the data and its fields actually mean, not just give technical names. The example at the bottom demonstrates the problem. You find a homicide dataset, but then encounter columns such as VECTOR and COORDINATE. If the metadata doesn't clearly explain those fields, having found the dataset isn't enough—you still don't know how to use it correctly.

## Slide 21: Data Cleaning in Data Lakes
- Data cleaning is the No. 1 most cited task in data lake
- Over 85% considered it either major or critical to the business
Notes: A data lake has a cleansed data layer. One of the major challenges in building that layer is deciding how to detect and handle incorrect data Because data lakes collect data from many different sources, often in raw form, the data may contain errors, missing values, duplicates, or unrealistic values. This makes data cleaning one of the major tasks when working with data lakes

## Slide 22: Evolving Data in Data Lakes
- Many duplicates as data sets are often being copied for new projects
- Data sets are constantly being updated, having their schema altered, being derived into new ones, and disappearing/reappearing
- Data set versioning is to maintain all versions of datasets for storage cost-saving, collaboration, auditing, and experimental reproducibility
Notes: Another challenge of managing a large data lake is that its datasets are not static—they continuously evolve People often copy datasets for different projects, creating many duplicates. Meanwhile, the original datasets may change over time: new records are added, columns change, new datasets are derived from them, or datasets are removed and later restored. This makes it difficult to know which dataset/version was actually used for a particular analysis. Therefore, we use dataset versioning: keeping track of different versions of a dataset, similar to version control for code. storage cost-saving → rather than keeping many complete independent copies, versioning systems can store/manage changes efficiently; collaboration → people know which version others are using; auditing → we can see what changed and when; reproducibility → we can reproduce an analysis using exactly the same data version.

## Slide 23: Diversity in Data Lakes
- Dataset formats in the open world can be highly heterogeneous
- Ingestion and extraction is the task of bringing structured datasets into data lake
- Ingest already-structured data sets
- Extract structured data from unstructured and semi-structured data sources
- Data Integration is the task of finding joinable or union-able tables or of on-demand population a schema with all data from the lake that conforms to the schema
- Example: enrich Electronic Health Records (EPR) using data from various non-standard personal health record data sets for better predicting health risks
- Joining or “union-ing” tables from different data sets and sources
Notes: This slide highlights the importance of effective ingestion, extraction, and integration techniques to make the data useful for analysis and decision-making. We have seen two challenges: first, finding and understanding datasets, which requires metadata management; second, managing datasets as they change, which requires versioning. A third challenge comes from the diversity of the data itself A data lake receives data from many different sources and formats. We first need to ingest data that is already structured, or extract structured information from semi-structured/unstructured sources. Once the data is available, we may want to integrate related datasets so they can be analysed together.

## Slide 24: Common Tasks in Building Data Lakes
- Ingestion
- Extraction (Type Inference)
- Metadata Management
- Cleaning
- Integration
- Discovery
- Versioning
Notes: Ingestion: importing data from various sources, such as databases, files, APIs, and streaming data platforms, into the data lake. 2. Extraction (Type Inference): extracting data from its original format and inferring its structure or schema. This is especially important for unstructured data. 3. Metadata Management: Metadata is data about data. It provides information about the data. Effective metadata management is crucial for understanding and managing the data in the data lake. 4. Cleaning: identifying and correcting errors, inconsistencies, and missing values in the data. 5. Integration: combining data from multiple sources. 6. Discovery: exploring the data to understand its characteristics, patterns, and relationships. Discovery techniques include visualization and statistical analysis. 7. Versioning: tracking and managing different versions of data sets. Versioning ensures that data can be traced back to its original source, and that changes to the data are documented and managed.

## Slide 25: Metadata Management in Data Lakes: Ideas
- Enrich data and meta data with semantic information, support template-based queries on metadata
- Extract deeply embedded metadata and contextual metadata to support topic-based discovery
- Integrate metadata about data, users, and queries, and support visual analytics
Notes: Enrich metadata with semantic information: Add information about the meaning of the data, not just technical details. For example, indicate that cust_id means Customer ID, or that salary represents an employee's annual salary. This supports easier template-based searches. enhancing the data and its metadata with additional context and meaning. This can involve adding tags, categories, or descriptions that provide more information about the data's content. Additionally, using templates for metadata queries can make the search process more efficient for users. Extract embedded and contextual metadata: Sometimes useful metadata isn't explicitly provided; it has to be discovered from the data itself or its context. For example, analysing a document may reveal that it concerns diabetes, even though the filename is simply report123.pdf. Adding “diabetes” as metadata then allows users to discover it when searching by topic. extracting metadata that is not explicitly defined but can be inferred from the data itself (example: specific locations discussed in the climate change dataset). By extracting this metadata, it becomes easier to discover relevant data based on its topic or subject matter. Integrate metadata about data, users, and queries: Don't only record information about the datasets. Also record who uses them and how they are searched/accessed. For example, Dataset A is frequently used by finance analysts and is commonly searched together with Dataset B. This information can then support visual analytics, such as showing relationships between datasets, users, and common queries. Example: A data lake might store metadata about each dataset, including its source, creation date, and usage statistics. It could also store information about the users who have accessed the data and the queries they have performed. This integrated metadata could be used to create visualizations that show which datasets are most popular or which users are accessing the data most frequently.

## Slide 26: Two Purposes and Ecosystems
- Analytic use cases: decision support based on data
- Data warehouses
- Structured data, SQL/Python
- Operational use cases: data intelligence in applications
- Data lakes
- Raw data, Java/Scala, Python, R, and SQL
- Potential convergence of data warehouses and data lakes
Notes: The two purposes and corresponding ecosystems for data management: Analytic Use Cases: Purpose: Decision support based on data. Ecosystem: Data warehouses. Data Type: Structured data. Programming Languages: SQL and Python. Data warehouses are designed for analytical purposes, providing a structured and organized environment for storing and analyzing data. They typically use SQL for querying and data manipulation, and Python for more complex data analysis and machine learning tasks. 2. Operational Use Cases: Purpose: Data intelligence in applications. Ecosystem: Data lakes. Data Type: Raw data. Programming Languages: Java, Scala, Python, R, and SQL. Data lakes are designed to store large amounts of raw data in its native format, allowing for flexible exploration and analysis. They are often used in operational environments where data is continuously generated and needs to be processed in real-time or near real-time. Programming languages like Java, Scala, Python, R, and SQL are commonly used for data processing and analysis in data lake environments. Analytic use case: “Analyse our historical sales and give management a report.” → decision supportOperational use case: “Use customer data to automatically recommend a product while the customer is using the app.” → data intelligence embedded in the application Potential convergence of data warehouses and data lakes: This could involve using data lakes for initial data storage and exploration and then migrating relevant data to data warehouses for more structured analysis and reporting. As data lakes gain warehouse-like data management capabilities, the two architectures are beginning to converge. This has led to the idea of the data lakehouse, which attempts to combine the advantages of both.

## Slide 27: Data Lakehouses
- “A data lakehouse is a new, open data management architecture that combines the flexibility, cost-efficiency, and scale of data lakes with the data management and ACID transactions of data warehouses, enabling business intelligence (BI) and machine learning (ML) on all data.” (Databricks)
Notes: https://www.xenonstack.com/insights/data-lake-vs-warehouse-vs-data-lakehouse Data lakehouse = data lake flexibility + data warehouse management/reliability From a data lake, it aims to keep the ability to store large amounts of diverse/raw data cheaply and flexibly, useful for ML and data science. From a data warehouse, it adds stronger structure and management features, making the same environment more suitable for reliable BI and analytics. The Four ACID Properties Atomicity: Treats a transaction as an all-or-nothing unit. If any step fails, the entire operation rolls back so no partial changes occur. Consistency: Ensures the database moves from one valid state to another. It obeys all defined rules, constraints, and data types. Isolation: Keeps concurrent transactions from interfering with each other. Operations run as if they have exclusive access to the database. Durability: Guarantees that once a transaction commits, the changes are permanent. They survive system crashes or power loss. A traditional data lake is very flexible, but that flexibility can cause problems: data may have inconsistent schemas, poor quality, duplicates, or uncontrolled changes. A lakehouse adds warehouse-like controls to the data lake, such as: Schema enforcement → prevents invalid/incompatible data from entering managed tables. ACID transactions → prevents partial or conflicting updates. Governance → controls access and keeps track of data ownership, lineage, etc. Data quality/consistency controls → applications and reports can rely on agreed, managed versions of the data. For example, imagine a BI dashboard reports: Total Sales = 20 million SAR If the underlying dataset is being updated while the dashboard is reading it, you don't want the dashboard to accidentally read half old data and half new data. Transaction support helps ensure it sees a consistent state. So reliable BI means analysts can trust that the data they query is consistent, controlled, and appropriately structured, rather than simply querying arbitrary raw files in a lake.

## Slide 28: Lakehouses
- Transaction support
- Schema enforcement and governance
- BI support
- Decoupling between storage and compute
- Open storage formats
- Support for diverse data types, ranging from unstructured to structured
- Support for diverse workloads: data science, machine learning, SQL and analytics
- End-to-end streaming: real-time reports
Notes: Enables reliable and consistent data management, similar to traditional databases (supports reliable database-style transactions, typically with ACID properties). Provides a structured approach to data organization and management, while allowing for flexibility. Schema enforcement: Data written to a managed table must follow its expected structure. For example, if Age should be numeric, incompatible data can be rejected rather than silently corrupting the table. Governance: Controls and manages who can access which data, how it is used, its quality, lineage, security, etc. Integrates with business intelligence tools for data analysis and reporting Separates storage and processing resources, allowing for scalability and cost-efficiency. Example: If the data volume increases, you can easily add more storage capacity without affecting the processing power. Supports a variety of data formats (xml, json,…), making it easier to integrate data from different sources. Handles a wide range of data types, including structured, semi-structured, and unstructured data. Accommodates various data processing tasks, such as data science, machine learning, SQL queries, and analytics. Enables real-time data processing and reporting, making it suitable for applications that require timely insights.

## Slide 29: Data Warehouse, Data Lake, Lakehouse:
- Data warehouse
- Data lake
- Lakehouse
- Strength
- Governed, structured, historical data
- Stores raw data at scale in many formats
- Combines lake flexibility with warehouse-like management
- Typical Use
- BI dashboards, OLAP, trusted reporting
- Data science, exploration, logs, images, semi-structured data
- BI + ML on open data with transactions/governance
- When to Use Which?
Notes: Governance: Controls and manages who can access which data, how it is used, its quality, lineage, security, etc. With data lakehouse, we keep the flexibility and openness of a data lake, but add warehouse-like transaction support and governance, allowing the same data to support both BI and ML.

## Slide 30: Data Fabric and Data Virtualization
- “Data fabric is an architecture that facilitates the end-to-end integration of various data pipelines and cloud environments through the use of intelligent and automated systems” (IBM)
- A holistic and unified data architecture that enables organizations to manage data across their entire ecosystem, regardless of the source, format, location, or technology
- A data fabric provides a single point of access to all data, while abstracting away the underlying complexity and heterogeneity of the data landscape
Notes: Fabric → How do we connect and access data distributed across different systems? A data fabric is an architecture that runs technologies and services to assist a corporation in managing its data. A company might use a data fabric to connect its data warehouse, data lakes, and other data sources, and to automate data integration and management processes. A data fabric connects distributed data sources and uses metadata, automation and intelligent tools to make the data easier to discover, integrate, govern and access without requiring everything to be moved into one central repository.

## Slide 31: Data Virtualization
- “Data virtualization is one of the technologies that enables a data fabric approach. Rather than physically moving the data from various on-premises and cloud sources using the standard ETL (extract, transform, load) processes, a data virtualization tool connects to the different sources, integrating only the metadata required and creating a virtual data layer”
- Data Virtualization can be a component or a layer in a data fabric architecture
Notes: data virtualization simplifies data access and management by providing a unified view of data from various sources, without requiring physical data movement. Example: A retail company with multiple systems: sales, customers and inventory. Using data virtualization, the company can create a virtual data warehouse that combines data from all these sources. This allows analysts to query the data using a single SQL statement, without having to worry about the underlying systems or data formats. For example, they could query for the total sales of a particular product category across different stores, even though the data is stored in different systems.

## Slide 32: Data Mesh
- A data mesh creates multiple domain-specific systems, each specialized according to its functions and uses, thus bringing data closer to consumers
- Data Mesh is a specific architecture pattern focused on data management
Notes: https://www.xenonstack.com/blog/data-fabric-vs-data-mesh https://atlan.com/data-mesh-vs-data-mart/#how-is-data-mesh-different-from-data-mart

## Slide 33: Outline
- Data warehouse
- Data warehouse modeling: schema and measures
- Data cube: a multidimensional data model
- Schemas for multidimensional data models: stars, snowflakes, and fact constellations
- Concept hierarchies
- Measures: categorization and computation
- OLAP operations

## Slide 34: From Tables and Spreadsheets to Data Cubes
- A data warehouse is based on a multidimensional data model which views data in the form of a data cube
- A data cube, such as sales, allows data to be modeled and viewed in multiple dimensions
- Dimension tables, such as item (item_name, brand, type), or time(day, week, month, quarter, year)
- Fact table contains measures (such as dollars_sold) and keys to each of the related dimension tables
- Data cube: A lattice of cuboids
- In data warehousing literature, an n-D base cube is called a base cuboid
- The top most 0-D cuboid, which holds the highest-level of summarization, is called the apex cuboid
- The lattice of cuboids forms a data cube.

## Slide 35: Data Cube: A Lattice of Cuboids
- time,item
- time,item,location
- time, item, location, supplier
- all
- time
- item
- location
- supplier
- time,location
- time,supplier
- item,location
- item,supplier
- location,supplier
- time,item,supplier
- time,location,supplier
- item,location,supplier
- 0-D (apex) cuboid
- 1-D cuboids
- 2-D cuboids
- 3-D cuboids
- 4-D (base) cuboid

## Slide 36: Conceptual Modeling of Data Warehouses
- Modeling data warehouses: dimensions & measures
- Star schema: A fact table in the middle connected to a set of dimension tables
- Snowflake schema: A refinement of star schema where some dimensional hierarchy is normalized into a set of smaller dimension tables, forming a shape similar to snowflake
- Fact constellations: Multiple fact tables share dimension tables, viewed as a collection of stars, therefore called galaxy schema or fact constellation

## Slide 37: Star Schema: An Example
- time_key
- day
- day_of_the_week
- month
- quarter
- year
- time
- location_key
- street
- city
- state_or_province
- country
- location
- Sales Fact Table
- time_key
- item_key
- branch_key
- location_key
- units_sold
- dollars_sold
- avg_sales
- Measures
- item_key
- item_name
- brand
- type
- supplier_type
- item
- branch_key
- branch_name
- branch_type
- branch
Notes: https://www.techtarget.com/searchdatamanagement/definition/star-schema#:~:text=The%20star%20schema%20is%20used,queries%20typical%20of%20these%20applications.

## Slide 38: Snowflake Schema: An Example
- time_key
- day
- day_of_the_week
- month
- quarter
- year
- time
- location_key
- street
- city_key
- location
- Sales Fact Table
- time_key
- item_key
- branch_key
- location_key
- units_sold
- dollars_sold
- avg_sales
- Measures
- item_key
- item_name
- brand
- type
- supplier_key
- item
- branch_key
- branch_name
- branch_type
- branch
- supplier_key
- supplier_type
- supplier
- city_key
- city
- state_or_province
- country
- city

## Slide 39: Fact Constellation: An Example
- time_key
- day
- day_of_the_week
- month
- quarter
- year
- time
- location_key
- street
- city
- province_or_state
- country
- location
- Sales Fact Table
- time_key
- item_key
- branch_key
- location_key
- units_sold
- dollars_sold
- avg_sales
- Measures
- item_key
- item_name
- brand
- type
- supplier_type
- item
- branch_key
- branch_name
- branch_type
- branch
- Shipping Fact Table
- time_key
- item_key
- shipper_key
- from_location
- to_location
- dollars_cost
- units_shipped
- shipper_key
- shipper_name
- location_key
- shipper_type
- shipper

## Slide 40: Concept Hierarchy Generation
- A concept hierarchy organizes attribute values from detailed, low-level concepts to more general, high-level concepts.
- Concept hierarchy is created by replacing lower-level values (such as numeric values for age) with higher-level concepts concepts (such as youth, adult, or senior).
- Ex: Age → Youth → Adult → Senior
- Concept Hierarchies may be:
- Defined manually by domain experts or data warehouse designers.
- Generated automatically from the data.
- In a data warehouse, concept hierarchies are commonly associated with dimensions and support analysis at different levels of detail.
- Enable roll-up and drill-down operations, allowing users to move between summarized and detailed views of the data.

## Slide 41: A Concept Hierarchy for a Dimension (location)
- all
- Europe
- North_America
- Mexico
- Canada
- Spain
- Germany
- Vancouver
- M. Wind
- L. Chan
- ...
- ...
- ...
- ...
- ...
- ...
- all
- region
- office
- country
- Toronto
- Frankfurt
- city
Notes: Dimensions define concept hierarchies. A concept hierarchy defines a sequence of mappings from a set of low-level concepts to higher-level, more general concepts. It defines the structure of dimension tables, which are essential components of data warehouses.

## Slide 42: Data Cube Measures: Three Categories
- Distributive: if the result derived by applying the function to n aggregate values is the same as that derived by applying the function on all the data without partitioning
- E.g., count(), sum(), min(), max()
- Algebraic: if it can be computed by an algebraic function with M arguments (where M is a bounded integer), each of which is obtained by applying a distributive aggregate function
- avg(x) = sum(x) / count(x)
- Is min_N() an algebraic measure? How about standard_deviation()?
- Holistic: if there is no constant bound on the storage size needed to describe a subaggregate.
- E.g., median(), mode(), rank()
Notes: min() >> the minimum temperature in the entire month min_N() >> minimum temperature in each week (N minimum values) Unlike distributive and algebraic measures, holistic measures cannot be calculated by simply breaking down the data into smaller parts and applying functions to each part. They require a more holistic approach that takes into account the entire dataset. Example: To calculate the median, you need to sort the entire dataset and find the middle value. This cannot be done by simply applying a function to each individual data point.

## Slide 43: Multidimensional Data
- Sales volume as a function of product, month, and region
- Product
- Region
- Month
- Dimensions: Product, Location, Time
- Hierarchical summarization paths
- Industry Region Year
- Category Country Quarter
- Product City Month Week
- Office Day
Notes: These represent different levels of aggregation within each dimension. For example, the time dimension has levels such as year, quarter, month, and day.

## Slide 44: Cuboids Corresponding to the Cube
- Total annual sales
- of TVs in U.S.A.
- Date
- Product
- Country
- All, All, All
- sum
- sum
- TV
- VCR
- PC
- 1Qtr
- 2Qtr
- 3Qtr
- 4Qtr
- U.S.A
- Canada
- Mexico
- sum
Notes: https://www2.cs.uregina.ca/~dbd/cs831/notes/dcubes/dcubes.html

## Slide 45: A Sample Data Cube
- all
- product
- date
- country
- product,date
- product,country
- date, country
- product, date, country
- 0-D (apex) cuboid
- 1-D cuboids
- 2-D cuboids
- 3-D (base) cuboid

## Slide 46: Outline
- Data warehouse
- Data warehouse modeling: schema and measures
- OLAP operations
- Typical OLAP operations
- Indexing OLAP data: bitmap index and join index
- Storage implementation: column-based databases

## Slide 47: Online Analytic Processing (OLAP)
- Conceptually, we may explore all possible subspaces for interesting patterns
- Some fundamental problems in analytics and data mining
- What patterns are interesting?
- How can we explore all possible subspaces systematically and efficiently?
- Aggregates and group-bys are frequently used in data analysis and summarization
- SELECT time, altitude, AVG(temp)
- FROM weather GOUP BY time, altitude;
- In TPC, 6 standard benchmarks have 83 queries, aggregates are used 59 times, group-bys are used 20 times
- Online analytical processing (OLAP): the techniques that answer multi-dimensional analytical (MDA) queries efficiently
Notes: In a multidimensional model, data are organized into multiple dimensions, and each dimension contains multiple levels of abstraction defined by concept hierarchies. This organization provides users with the flexibility to view data from different perspectives. A number of OLAP data cube operations empower interactive querying and analysis of the data at hand. Hence, OLAP provides a user-friendly environment for interactive data analysis.

## Slide 48: OLAP Operations
- Roll up (drill-up): summarize data by climbing up hierarchy or by dimension reduction
- (Day, Store, Product type, SUM(sales)  (Month, City, *, SUM(sales))
- Drill down (roll down): reverse of roll-up, from higher level summary to lower level summary or detailed data, or introducing new dimensions
- http://www.tutorialspoint.com/dwh/images/rollup.jpg

## Slide 49: Other Operations
- Dice: pick specific values or ranges on some dimensions
- Pivot: “rotate” a cube – changing the order of dimensions in visual analysis
- http://www.tutorialspoint.com/dwh/images/dice.jpg
- http://en.wikipedia.org/wiki/File:OLAP_pivoting.png

## Slide 50: Typical OLAP Operations

## Slide 51: OLAP Query Example
- In a table about medicine trials (age, gender, …, succeed, …), find the total number of succeeding trials
- Method 1: scan the table once
- Method 2: build a B+ tree index on attribute succeed, still need to access all records of succeeding trails
- Can we get the count without scanning many records, even not all records of succeeding trails?
- This motivates the use of structures such as a bitmap index, which can answer this type of aggregate query much more efficiently.
Notes: The answer lies in the nature of OLAP systems and data cubes. OLAP systems are designed to efficiently analyze large datasets by pre-calculating aggregations at different levels of detail. This allows for quick retrieval of summary information without having to scan every individual record.

## Slide 52: Bitmap Index
- A bitmap index represents each record using a bit value, typically 1 or 0, indicating whether a condition is satisfied.
- For n records, a bitmap index has n bits and can be packed into n /8 bytes or n /32 words
- Each bit corresponds to a specific row-id.
- From a bit to the row-id:
- If the j-th bit is located in the p-th byte:
- row-id = p × 8 + j
- age
- succeed
- …
- 45
- 1
- …
- 37
- 0
- …
- …
- …
- …
- 52
- 1
- …
- 1
- 0
- …
- 0

## Slide 53: Bitmap Index
- Counting using bitmap index
- Bitmap indexes allow fast counting by counting the number of 1-bits in the bitmap.
- A lookup table such as shcount[] can store the number of 1-bits for each possible byte value.
- Example: shcount[01100101]=4
- Instead of examining each record individually,
- the system processes the bitmap in blocks:
- count = 0;
- for (i = 0; i < SHNUM; i++)
- count += shcount[B[i]];
- age
- succeed
- …
- 45
- 1
- …
- 37
- 0
- …
- …
- …
- …
- 52
- 1
- …
- 1
- 0
- …
- 0

## Slide 54: Bitmap Index
- For n records, a bitmap index has n bits and can be packed into n /8 bytes and n /32 words
- From a bit to the row-id: the j-th bit of the p-th byte  row-id = p*8 +j
- Counting using bitmap index
- Shcount[] contains the number of bits in the entry subscript
- Example: shcount[01100101]=4
- count = 0;
- for (i = 0; i < SHNUM; i++)
- count += shcount[B[i]];
- age
- succeed
- …
- 45
- 1
- …
- 37
- 0
- …
- …
- …
- …
- 52
- 1
- …
- 1
- 0
- …
- 0

## Slide 55: Indexing OLAP Data Using Bitmap Indices

## Slide 56: Advantages of Bitmap Index
- Efficient in space
- Ready for logic composition
- C = C1 AND C2
- Bitmap operations can be used
- Bitmap index only works for categorical data with low cardinality
- Naively, we need 50 bits per entry to represent the state of a customer in US
- How to represent a sale in dollars?
Notes: Bitmap indexes are typically more compact than traditional B-tree indexes, especially for columns with a large number of distinct values. This is because bitmap indexes store data as a bit array Bitmap indexes can be easily combined using logical operations (AND, OR, NOT) to create more complex queries. For example, you can use bitmap indexes to find customers who are both male and over 30 years old. Bitmap indexes are most effective for columns with a limited number of distinct values (low cardinality). For columns with a large number of distinct values (high cardinality), bitmap indexes can become less efficient.

## Slide 57: Horizontal versus Vertical Storage
- A fact table for data warehousing is often fat
- Tens of even hundreds of dimensions/attributes
- A query is often about only a few attributes
- Horizontal storage: tuples are stored one by one
- Vertical storage: tuples are stored by attributes
- A1
- A2
- …
- A100
- x1
- x2
- …
- x100
- …
- …
- …
- …
- z1
- z2
- …
- z100
- A1
- A2
- …
- A100
- x1
- x2
- …
- x100
- …
- …
- …
- …
- z1
- z2
- …
- z100
Notes: Vertical storage can significantly improve query performance, especially for analytical queries that only involve a few attributes. This is because the data for those attributes is stored together, reducing the need to scan entire rows.

## Slide 58: Column-based Storage

## Slide 59: Query Answering Using Vertical Storage
- Find the information of tuple t
- Typical in OLTP
- Horizontal storage: get the whole tuple in one search
- Vertical storage: search 100 lists
- Find SUM(a100) GROUP BY {a22, a83}
- Typical in OLAP
- Horizontal storage (no index): search all tuples O(100n), where n is the number of tuples
- Vertical storage: search 3 lists O(3n), 3% of the horizontal storage method
- Projection index: vertical storage
Notes: For OLTP (Online Transaction Processing) queries, which typically involve retrieving a single tuple, horizontal storage is more efficient as it requires a single search. For OLAP (Online Analytical Processing) queries, which often involve aggregating data across multiple dimensions, vertical storage is more efficient. This is because vertical storage allows for faster access to specific columns, reducing the amount of data that needs to be scanned.
