# Chap08 - Cluster Analysis

## Slide 1: Chapter 8:
- Cluster Analysis: Basic Concepts and Methods

## Slide 2: Outline
- Cluster analysis
- Partitioning methods
- Hierarchical methods
- Density-based and grid-based methods
- Evaluation of clustering

## Slide 3: Outline
- Cluster analysis
- What is cluster analysis?
- Requirements for cluster analysis
- Overview of basic clustering methods
- Partitioning methods
- Hierarchical methods
- Density-based and grid-based methods
- Evaluation of clustering

## Slide 4: Cluster Analysis: A Quick Overview
- When flying over a city, one can easily identify fields, forests, commercial areas, and residential areas based on their features, based on their similarities—without being told how to group them This is the power of cluster analysis
- This chapter, we will explore different clustering methods and answer the following questions:
- How do we measure similarity between data points?
- Can we efficiently cluster large datasets?
- Can we find clusters of different shapes and sizes?
- How can we evaluate the quality of the clusters?
Notes: Clusters can have different, irregular shapes rather than being limited to circular or spherical groups. For example, data points might form: Circular clusters: Points grouped around a centre. Elongated clusters: Points forming a long, narrow group. Curved clusters: Points forming a crescent or spiral. Irregular clusters: Points forming more complex shapes. ----------------------------------------------------------------------------- When flying over a city, one can easily identify fields, forests, commercial areas, and residential areas based on their features, without anyone’s explicit “training”—This is the power of cluster analysis This chapter systematically study cluster analysis methods and help answer the following: What are the different proximity measures for effective clustering? Can we cluster a massive number of data points efficiently? Can we find clusters of arbitrary shape? At multiple levels of granularity? How can we judge the quality of the clusters discovered by our system?

## Slide 5: The Value of Cluster Analysis
- Why is cluster analysis useful?
- Organise data: Group similar data points to make large datasets easier to understand
- Discover hidden patterns: Identify groups and relationships that may not be obvious
- Support other data mining tasks: Clustering can help with classification, pattern discovery, and outlier detection
Notes: Discover hidden patterns: For example, a supermarket can use clustering to discover groups of customers with similar shopping habits, such as those who frequently buy healthy food, discounted products, or baby products. These groups are discovered from the data rather than defined beforehand. ----------------------------------------------------------------------------- What is the value of cluster analysis? Cluster analysis helps you partition massive data into groups based on its features Cluster analysis will often help subsequent data mining processes such as pattern discovery, classification, and outlier analysis What roles does cluster analysis play in the Data Mining Specialization? You will learn various scalable methods to find clusters from massive data You will learn how to mine different kinds of clusters effectively You will also learn how to evaluate the quality of the clusters you find Cluster analysis will help with classification, outlier analysis, and other data mining tasks

## Slide 6: Broad Applications of Cluster Analysis
- Data summarization, compression, and reduction
- Group similar data to simplify datasets and reduce storage (e.g., image compression)
- Recommendation systems and customer segmentation
- Group users or products based on similarities (e.g., shopping habits or interests)
- Dynamic trend detection
- Clustering stream data and detecting trends and patterns
- Multimedia data analysis, biological data analysis, and social network analysis
- Group similar images, audio clips, genes, or social network users
- Supporting other data mining tasks
- Use clustering to simplify data before classification or pattern discovery
- Outlier detection
- Identify data points that are very different from others (i.e., far from existing clusters)
Notes: Clustering can simplify large datasets by grouping similar data points and representing them with fewer values. For example, in image compression, similar colours can be grouped and replaced with one representative colour, reducing the number of colours needed to represent the image. This is an example of vector quantization, where many similar values are replaced by a smaller set of representative values. ----------------------------------------------------------------------------- Data summarization, compression, and reduction Examples: Image processing or vector quantization Collaborative filtering, recommendation systems, or customer segmentation Finding like-minded users or similar products Dynamic trend detection Clustering stream data and detecting trends and patterns Multimedia data analysis, biological data analysis, and social network analysis Examples: Clustering video/audio clips or gene/protein sequences A key intermediate step for other data mining tasks Generating a compact summary of data for classification, pattern discovery, and hypothesis generation and testing Outlier detection: Outliers are those “far away” from any cluster

## Slide 7: What Is Cluster Analysis?
- What is a cluster?
- A cluster is a collection of data objects which are:
- Similar (or related) to one another within the same group (i.e., cluster)
- Dissimilar (or unrelated) to the objects in other groups (i.e., clusters)
- Cluster analysis (or clustering)
- Given a set of data points, partition them into a set of groups (i.e., clusters) which are as similar as possible
- Cluster analysis is unsupervised learning (i.e., no predefined classes)
- This contrasts with classification (i.e., supervised learning)
Notes: Typical ways to use/apply cluster analysis As a stand-alone method: To explore data and discover natural groups As a preprocessing step: To support other data mining tasks

## Slide 8: Considerations for Cluster Analysis
- Clustering structure (Single-level vs. Hierarchical)
- Single-level: Divide data into groups at one level
- Hierarchical: Organise groups into smaller groups at multiple levels
- Cluster membership (Exclusive vs. Non-exclusive)
- Exclusive: Each data point belongs to only one cluster
- Non-exclusive: A data point can belong to multiple clusters
- Similarity measure (Distance vs. Connectivity)
- Distance-based: Group points based on how close they are to each other
- Connectivity-based: Group points based on how they are connected (e.g., through dense regions)
- Clustering space (Full space vs. Subspaces)
- Full space: Use all features to group data
- Subspaces: Use only selected features to find meaningful groups
Notes: Different clustering methods group data in different ways. When choosing a method, we should consider: Single-level vs. hierarchical: Group students by major, or group them first by college and then by major. Exclusive vs. non-exclusive: A customer belongs to one shopping group or multiple groups based on different shopping habits. Distance vs. connectivity: Group nearby houses by distance, or group houses that form connected neighbourhoods. Full space vs. subspaces: Group students using all available attributes (age, GPA, attendance) or only GPA and attendance. ----------------------------------------------------------------------------- Partitioning criteria Single level vs. hierarchical partitioning (often, multi-level hierarchical partitioning is desirable, e.g., grouping topical terms) Separation of clusters Exclusive (e.g., one customer belongs to only one region) vs. non-exclusive (e.g., one document may belong to more than one class) Similarity measure Distance-based (e.g., Euclidean, road network, vector) vs. connectivity-based (e.g., density or contiguity) Clustering space Full space (often when low dimensional) vs. subspaces (often in high-dimensional clustering)

## Slide 9: Requirements and Challenges in Clustering
- Quality
- Handle different types of data (numerical, categorical, text, etc.) and mixture of multiple types
- Discover clusters of different shapes and sizes
- Handle noisy data and outliers
- Scalability
- Work efficiently with large datasets
- Handle data with many features (high-dimensional data)
- Handle new or continuously arriving data
- Constraint-based clustering
- Allow users to specify rules or requirements for how data should be grouped
- Interpretability and usability
- Produce clusters that are easy to understand and useful in practice
Notes: When choosing a clustering algorithm, we need to consider more than just how it groups data. Different datasets and applications have different requirements, and these can create challenges. For example, an algorithm may work well with small numerical datasets but struggle with large datasets, outliers, or different data types. These requirements can be grouped into four main areas: quality, scalability, constraints, and interpretability. Constraints example: Group students based on similarity while ensuring each group has at least five students. ----------------------------------------------------------------------------- Quality Ability to deal with different types of attributes: Numerical, categorical, text, multimedia, networks, and mixture of multiple types Discovery of clusters with arbitrary shape Ability to deal with noisy data Scalability Clustering all the data instead of only on samples High dimensionality Incremental or stream clustering and insensitivity to input order Constraint-based clustering User-given preferences or constraints; domain knowledge; user queries Interpretability and usability

## Slide 10: Typical Clustering Methodologies
- Distance-based methods:
- Partitioning methods (K-Means, K-Medians, K-Medoids): Divide data into a fixed number of clusters based on similarity
- Hierarchical methods (Agglomerative vs. divisive methods): Build a hierarchy of clusters by repeatedly merging or splitting groups
- Density-based methods:
- Density-based methods: Identify dense regions of data points and connect nearby dense regions to form clusters of different shapes
- Grid-based methods:
- Grid-based methods: Divide the data space into cells and identify clusters based on these cells
Notes: Partitioning: Divide data into a fixed number of clusters. Hierarchical: Build clusters by merging or splitting groups. Density-based: Find clusters in densely populated regions. Grid-based: Divide the data space into cells and group dense cells. K-Medoids: an actual data point with the smallest total distance to all other points Agglomerative clustering starts with individual data points and combines similar ones into larger groups. Divisive clustering does the opposite: it starts with one large group and divides it into smaller groups. Density-based: Data space is explored at a high-level of granularity and then post-processing to put together dense regions into an arbitrary shape (Find clusters in areas where data points are closely grouped together) Probabilistic and generative models: This refers to probabilistic clustering, where we assume that the data was generated from different probability distributions. Instead of simply grouping points based on distance, we estimate how likely each point is to belong to each cluster. High-dimensional clustering: -Subspace clustering: Find clusters using selected subsets of features -Dimensionality reduction: Reduce the number of features to make clustering easier High-dimensional clustering: For example, imagine a dataset with 1,000 students and 20 features: Clustering: Groups the 1,000 students based on their similarities. Dimensionality reduction: Reduces the 20 features to a smaller number while preserving important information. ----------------------------------------------------------------------------- Distance-based methods: Partitioning algorithms: K-Means, K-Medians, K-Medoids Hierarchical algorithms: Agglomerative vs. divisive methods Density-based and grid-based methods: Density-based: Data space is explored at a high-level of granularity and then post-processing to put together dense regions into an arbitrary shape Grid-based: Individual regions of the data space are formed into a grid-like structure Probabilistic and generative models: Modeling data from a generative process High-dimensional clustering Subspace clustering: Find clusters on various subspaces Dimensionality reduction: A vertical form (i.e., columns) of clustering

## Slide 11: Clustering Different Types of Data
- Clustering can be applied to different types of data by identifying similarities between data points
- Data type
- How can we group similar data?
- Numerical data
- Group students with similar grades and attendance rates
- Categorical data
- Group customers with similar preferences, such as payment methods and preferred product categories
- Text data
- Group documents or news articles discussing similar topics
- Multimedia data
- Group images with similar visual features or audio clips with similar sounds
- Time-series and sequence data
- Group data with similar patterns in their values or order (e.g., stock price trends or DNA sequences)
- Network data
- Group users who have similar connections in a social network
Notes: Clustering Different Types of Data Numerical data Most earliest clustering algorithms were designed for numerical data Categorical data (including binary data) Discrete data, no natural order (e.g., sex, race, zip-code, and market-basket) Text data: Popular in social media, Web, and social networks Features: High-dimensional, sparse, value corresponding to word frequencies Methods: Combination of k-means and agglomerative; topic modeling; co-clustering Multimedia data: Image, audio, video (e.g., on Flickr, YouTube) Multi-modal (often combined with text data) Contextual: Containing both behavioral and contextual attributes Images: Position of a pixel represents its context, value represents its behavior Video and music data: Temporal ordering of records represents its meaning Time-series data: Sensor data, stock markets, temporal tracking, forecasting, etc. Data are temporally dependent Time: contextual attribute; data value: behavioral attribute Correlation-based online analysis (e.g., online clustering of stock to find stock tickers) Shape-based offline analysis (e.g., cluster ECG based on overall shapes) Sequence data: Weblogs, biological sequences, system command sequences Contextual attribute: Placement (rather than time) Similarity functions: Hamming distance, edit distance, longest common subsequence Sequence clustering: Suffix tree; generative model (e.g., Hidden Markov Model) Stream data: Real-time, evolution and concept drift, single pass algorithm Create efficient intermediate representation, e.g., micro-clustering User Insights and Interactions in Clustering Visual insights: One picture is worth a thousand words Human eyes: High-speed processor linking with a rich knowledge-base A human can provide intuitive insights; HD-eye: visualizing HD clusters Semi-supervised insights: Passing user’s insights or intention to system User-seeding: A user provides a number of labeled examples, approximately representing categories of interest Multi-view and ensemble-based insights: Multi-view clustering: Multiple clusterings represent different perspectives Multiple clustering results can be ensembled to provide a more robust solution Validation-based insights: Evaluation of the quality of clusters generated May use case studies, specific measures, or pre-existing labels

## Slide 12: Outline
- Cluster analysis
- Partitioning methods
- K-means: a centroid-based techniques
- Variations of k-means
- Hierarchical methods
- Density-based and grid-based methods
- Evaluation of clustering

## Slide 13: Partitioning Algorithms: Basic Concepts
- Partitioning method:
- Divide a dataset of data points into clusters
- Aim to create clusters by minimising an objective function (a measure of clustering error)
- Iteratively improve the clusters to reduce this error
- A common objective function: Sum of Squared Errors (SSE)
- Where:
- : Number of clusters
- : The -th cluster
- : A data point belonging to cluster
- : The centre of cluster (e.g., its centroid)
Notes: Partitioning algorithms: Divide a dataset into a specified number of clusters (K). Each data point is assigned to a cluster based on its similarity to other points. The goal is to form clusters where points within the same cluster are similar, while points in different clusters are less similar. Different partitioning algorithms can use different objective functions. For example, standard K-Means minimises squared Euclidean distances to centroids, while K-Medoids typically minimises the sum of distances to medoids. Finding the absolute best grouping can be computationally expensive because there are many possible ways to divide the data. Algorithms such as K-Means use an iterative approach to find a good solution, although it may not be the best possible one. ----------------------------------------------------------------------------- Partitioning method: Discovering the groupings in the data by optimizing a specific objective function and iteratively improving the quality of partitions K-partitioning method: Partitioning a dataset D of n objects into a set of K clusters so that an objective function is optimized (e.g., the sum of squared distances is minimized, where is the centroid or medoid of cluster ) A typical objective function: Sum of Squared Errors (SSE) Problem definition: Given K, find a partition of K clusters that optimizes the chosen partitioning criterion Global optimal: Needs to exhaustively enumerate all partitions Heuristic methods (i.e., greedy algorithms): K-Means, K-Medians, K-Medoids, etc. Partitioning algorithms: Divide a dataset into a specified number of clusters (K). Each data point is assigned to a cluster based on its similarity to other points. The goal is to form clusters where points within the same cluster are similar, while points in different clusters are less similar. Different partitioning algorithms can use different objective functions. For example, standard K-Means minimises squared Euclidean distances to centroids, while K-Medoids typically minimises the sum of distances to medoids. Finding the absolute best grouping can be computationally expensive because there are many possible ways to divide the data. Algorithms such as K-Means use an iterative approach to find a good solution, although it may not be the best possible one. ----------------------------------------------------------------------------- Partitioning method: Discovering the groupings in the data by optimizing a specific objective function and iteratively improving the quality of partitions K-partitioning method: Partitioning a dataset D of n objects into a set of K clusters so that an objective function is optimized (e.g., the sum of squared distances is minimized, where 𝑐_𝑘 is the centroid or medoid of cluster 𝐶_𝑘) A typical objective function: Sum of Squared Errors (SSE) 𝑆𝑆𝐸(𝐶)=∑_(𝑘=1)^𝐾▒∑_(𝑥_𝑖∈𝐶_𝑘)▒|𝑥_𝑖−𝑐_𝑘 |^2 Problem definition: Given K, find a partition of K clusters that optimizes the chosen partitioning criterion Global optimal: Needs to exhaustively enumerate all partitions Heuristic methods (i.e., greedy algorithms): K-Means, K-Medians, K-Medoids, etc.

## Slide 14: The K-Means Clustering Method
- K-Means (MacQueen’67, Lloyd’57/’82):
- A partitioning algorithm that divides numerical data into clusters, each represented by a centroid (the mean of its data points)
- Algorithm:
- Initialise: Choose initial centroids
- Assign: Assign each data point to the cluster with the nearest centroid
- Update: Recalculate each centroid using the mean of the points assigned to its cluster
- Repeat: Repeat Steps 2–3 until the clusters stop changing (or changes become very small)
- Goal: Minimise the sum of squared distances between data points and their assigned centroids (SSE)
Notes: Different kinds of measures can be used such as: Manhattan distance (L1 norm), Euclidean distance (L2 norm), Cosine similarity The centroid is the mean, not necessarily an actual data point ----------------------------------------------------------------------------- K-Means (MacQueen’67, Lloyd’57/’82) Each cluster is represented by the center of the cluster Given K, the number of clusters, the K-Means clustering algorithm is outlined as follows Select K points as initial centroids Repeat Form K clusters by assigning each point to its closest centroid Re-compute the centroids (i.e., mean point) of each cluster Until convergence criterion is satisfied Different kinds of measures can be used Manhattan distance (L1 norm), Euclidean distance (L2 norm), Cosine similarity

## Slide 15: Example: K-Means Clustering
- The original data points & randomly select K = 2 centroids
- Select K points as initial centroids
- Repeat
- Form K clusters by assigning each point to its closest centroid
- Re-compute the centroids (i.e., mean point) of each cluster
- Until convergence criterion is satisfied
- Assign points to clusters
- Re-compute cluster centers
- Redo point assignment
- Execution of the K-Means Clustering Algorithm
Notes: K-Means starts with K initial cluster centres. Each point joins the cluster with the nearest centre. The algorithm then recalculates the centres based on the assigned points. This process repeats until the assignments stabilise. The initial centres can affect the final result, which is why we will later discuss K-Means++.

## Slide 16: K-Means Variations and Related Partitioning Methods
- Choosing better initial centroid estimates
- K-means++, Intelligent K-Means, Genetic K-Means
- Using different methods to represent cluster centres
- K-Medoids, K-Medians, K-Modes
- Applying feature transformation techniques
- Weighted K-Means, Kernel K-Means
Notes: K-Means++ Improves the selection of initial centroids to reduce the risk of poor clustering results. K-Medoids Uses actual data points as cluster centres, making it less sensitive to outliers. K-Medians Uses the median instead of the mean to represent each cluster. K-Modes Uses modes (most frequent categorical values) to cluster categorical data. Weighted K-Means is about assigning different importance to features or observations

## Slide 17: Initialization of K-Means
- The problem with random initialisation
- K-Means starts by selecting initial centroids, often randomly
- Different initial centroids can produce different clustering results
- Poor initialisation may lead to higher clustering error (SSE)
- K-Means++: A better way to select initial centroids
- Select the first centroid randomly
- For each remaining data point, calculate its distance to the nearest already selected centroid
- Select the next centroid randomly, giving points farther from existing centroids a higher probability of being selected
- Repeat until initial centroids have been selected
- Run the standard K-Means algorithm
Notes: The point of the illustration: K-Means is sensitive to its initial centroids. Different starting points can lead to different results, potentially with different SSE values. K-Means++ does not simply select the farthest point. It uses squared distances as weights in a random selection, favouring points farther from existing centroids while still allowing other points to be chosen. K-Means++ favours distant points to spread the initial centroids, but does not automatically select the farthest point because it might be an outlier. K-Means++ does not guarantee the globally optimal clustering. It simply improves the initialisation process. Example (K = 3): Suppose A is randomly selected as the first centroid. We calculate the squared distances of B, C, and D from A and use them to assign selection probabilities. Points farther from A have a higher chance of being selected. Suppose D is selected next. We then calculate each remaining point's squared distance to its nearest centroid (A or D) and use the updated probabilities to select the third centroid. Once three centroids are selected, standard K-Means begins. ----------------------------------------------------------------------------- Different initializations may generate rather different clustering results (some could be far from optimal) Original proposal (MacQueen’67): Select K seeds randomly Need to run the algorithm multiple times using different seeds There are many methods proposed for better initialization of k seeds K-Means++ (Arthur & Vassilvitskii’07): The first centroid is selected at random The next centroid selected is the one that is farthest from the currently selected (selection is based on a weighted probability score) The selection continues until K centroids are obtained

## Slide 18: Example: Poor Initialization May Lead to Poor Clustering
- Rerun of the K-Means using another random K seeds
- This run of K-Means generates a poor-quality clustering
- Re-compute cluster centers
- Assign points to clusters
- Another random selection of k centroids for the same data points
Notes: This example uses the same dataset as the previous slide, but with different randomly selected initial centroids. Notice how K-Means converges to a different clustering result, with a less natural separation of the data points. This demonstrates how the choice of initial centroids can affect clustering quality and why methods such as K-Means++ are useful.

## Slide 19: Handling Outliers: From K-Means to K-Medoids
- The K-Means is sensitive to outliers
- Extreme values can pull the centroid (mean) away from the main group of data points
- K-Medoids
- Uses an actual data point (medoid) to represent each cluster instead of the mean
- The medoid is the point with the smallest total distance to the other points in its cluster
- This makes K-Medoids generally less sensitive to outliers
- K-Medoids clustering algorithm (swap-based approach)
- Select data points as the initial medoids
- Assign each data point to its nearest medoid
- Try swapping a medoid with a non-medoid data point
- Calculate whether the swap reduces the total clustering cost (sum of distances)
- Keep the swap if it improves the clustering
- Repeat until no further improvement is found
Notes: Unlike K-Means, which calculates the mean of each cluster, K-Medoids selects an actual data point to represent it. It starts with K medoids, assigns points to the nearest one, and then tries replacing medoids with other data points. A replacement is kept if it reduces the total distance within the clusters. This process continues until no better replacement is found. A medoid is the most centrally located data point within a cluster. ----------------------------------------------------------------------------- The K-Means algorithm is sensitive to outliers An object with an extremely large value may substantially distort the distribution of the data K-Medoids: Instead of taking the mean value of the object in a cluster as a reference point, medoids can be used, which is the most centrally located object in a cluster The K-Medoids clustering algorithm: Select K points as the initial representative objects (i.e., as initial K medoids) Repeat Assigning each point to the cluster with the closest medoid Randomly select a non-representative object Compute the total cost S of swapping the medoid m with If S < 0, then swap m with to form the new set of medoids Until convergence criterion is satisfied Unlike K-Means, which calculates the mean of each cluster, K-Medoids selects an actual data point to represent it. It starts with K medoids, assigns points to the nearest one, and then tries replacing medoids with other data points. A replacement is kept if it reduces the total distance within the clusters. This process continues until no better replacement is found. A medoid is the most centrally located data point within a cluster. ----------------------------------------------------------------------------- The K-Means algorithm is sensitive to outliers An object with an extremely large value may substantially distort the distribution of the data K-Medoids: Instead of taking the mean value of the object in a cluster as a reference point, medoids can be used, which is the most centrally located object in a cluster The K-Medoids clustering algorithm: Select K points as the initial representative objects (i.e., as initial K medoids) Repeat Assigning each point to the cluster with the closest medoid Randomly select a non-representative object 𝑜_𝑖 Compute the total cost S of swapping the medoid m with 𝑜_𝑖 If S < 0, then swap m with 𝑜_𝑖 to form the new set of medoids Until convergence criterion is satisfied

## Slide 20: PAM: A Typical K-Medoids Algorithm
- 0
- 1
- 2
- 3
- 4
- 5
- 6
- 7
- 8
- 9
- 10
- 0
- 1
- 2
- 3
- 4
- 5
- 6
- 7
- 8
- 9
- 10
- K = 2
- Arbitrary choose K object as initial medoids
- Assign each remaining object to nearest medoids
- Perform the best improving swap
- 0
- 1
- 2
- 3
- 4
- 5
- 6
- 7
- 8
- 9
- 10
- 0
- 1
- 2
- 3
- 4
- 5
- 6
- 7
- 8
- 9
- 10
- Stop when no swap reduces the total cost
- PAM Algorithm
- Select initial medoids
- Assign each point to its nearest medoid
- Evaluate all possible medoid–non-medoid swaps
- Perform the swap that reduces the total cost the most
- Repeat Steps 2–4 until no improvement is possible
- Evaluate all possible swaps
- 0
- 1
- 2
- 3
- 4
- 5
- 6
- 7
- 8
- 9
- 10
- 0
- 1
- 2
- 3
- 4
- 5
- 6
- 7
- 8
- 9
- 10
- Example of a candidate replacement
Notes: The diagrams illustrate the following process: Select K=2 initial medoids (dark blue points). Assign the remaining points to their nearest medoid. Select a non-medoid point as a candidate replacement. Calculate whether swapping it with an existing medoid reduces the total clustering cost. Accept the swap if it improves the result, then repeat. We start by selecting two data points as medoids and assigning the remaining points to the nearest medoid. PAM then considers replacing an existing medoid with another data point. If the replacement reduces the total distance between points and their assigned medoids, the swap is accepted. The process continues until no further improvement is possible.

## Slide 21: K-Modes: Clustering Categorical Data
- Converting categorical values into binary features can increase dimensionality and may reduce clustering quality
- Unlike K-Means, which uses numerical means and distances, K-Modes:
- Uses the mode (most frequent category) to represent each cluster
- Measures dissimilarity by counting the number of categorical attributes that do not match
- Updates each cluster's representative using the most frequent value of each attribute
- Algorithm:
- Select initial cluster representatives (modes)
- Assign each data point to the cluster with the fewest attribute mismatches
- Update each cluster's mode using the most frequent value of each attribute
- Repeat Steps 2–3 until the assignments stabilise
Notes: K-Modes extends the idea of K-Means to categorical data Suppose a cluster contains these customers: Customer Payment method Preferred product A Card Electronics B Card Clothing C Cash Electronics The cluster's mode is: Payment method: Card (appears twice). Preferred product: Electronics (appears twice). Therefore, its representative is (Card, Electronics). This representative combines the most frequent category for each attribute. Unlike a medoid, it does not necessarily have to match an actual record. ----------------------------------------------------------------------------- K-Means cannot handle non-numerical (categorical) data Mapping categorical value to 1/0 cannot generate quality clusters for high-dimensional data K-Modes: An extension to K-Means by replacing means of clusters with modes Dissimilarity measure between object X and the center of a cluster Z when ; and 0 otherwise This dissimilarity measure (distance function) is frequency-based Algorithm is still based on iterative object cluster assignment and centroid update A fuzzy K-Modes method is proposed to calculate a fuzzy cluster membership value for each object to each cluster A mixture of categorical and numerical data: Using a K-Prototype method ----------------------------------------------------------------------------- Fuzzy K-Modes Standard K-Modes assigns each data point to exactly one cluster. Fuzzy K-Modes allows a data point to belong to multiple clusters with different membership values. For example, a customer might have: Cluster 1: 70% membership Cluster 2: 25% membership Cluster 3: 5% membership K-Prototypes combines ideas from K-Means and K-Modes to cluster such datasets. It uses numerical distances for numerical attributes and category mismatches for categorical attributes, with a weighting factor to balance their contributions. K-Modes extends the idea of K-Means to categorical data Suppose a cluster contains these customers: Customer Payment method Preferred product A Card Electronics B Card Clothing C Cash Electronics The cluster's mode is: Payment method: Card (appears twice). Preferred product: Electronics (appears twice). Therefore, its representative is (Card, Electronics). This representative combines the most frequent category for each attribute. Unlike a medoid, it does not necessarily have to match an actual record. ----------------------------------------------------------------------------- K-Means cannot handle non-numerical (categorical) data Mapping categorical value to 1/0 cannot generate quality clusters for high-dimensional data K-Modes: An extension to K-Means by replacing means of clusters with modes Dissimilarity measure between object X and the center of a cluster Z Φ(𝑥_𝑗, 𝑧_𝑗 )= 1 when 𝑥_𝑗≠𝑧_𝑗; and 0 otherwise This dissimilarity measure (distance function) is frequency-based Algorithm is still based on iterative object cluster assignment and centroid update A fuzzy K-Modes method is proposed to calculate a fuzzy cluster membership value for each object to each cluster A mixture of categorical and numerical data: Using a K-Prototype method ----------------------------------------------------------------------------- Fuzzy K-Modes Standard K-Modes assigns each data point to exactly one cluster. Fuzzy K-Modes allows a data point to belong to multiple clusters with different membership values. For example, a customer might have: Cluster 1: 70% membership Cluster 2: 25% membership Cluster 3: 5% membership K-Prototypes combines ideas from K-Means and K-Modes to cluster such datasets. It uses numerical distances for numerical attributes and category mismatches for categorical attributes, with a weighting factor to balance their contributions.

## Slide 22: Outline
- Cluster analysis
- Partitioning methods
- Hierarchical methods
- Basic concepts of hierarchical clustering
- Agglomerative hierarchical clustering
- Divisive hierarchical clustering
- Density-based and grid-based methods
- Evaluation of clustering

## Slide 23: Hierarchical Clustering: Basic Concepts
- Hierarchical clustering
- Organises data into a hierarchy of clusters (groups within larger groups)
- The hierarchy is represented using a tree diagram called a dendrogram
- Unlike K-Means, we do not need to specify the number of clusters (K) in advance. We can choose the number later by cutting the dendrogram.
- Two categories of algorithms
- Agglomerative (bottom-up): Start with each data point as a separate cluster. Repeatedly merge the closest clusters
- Divisive (top-down): Start with all data points in one cluster. Repeatedly split clusters into smaller groups
Notes: Hierarchical clustering Generate a clustering hierarchy (drawn as a dendrogram) Not required to specify K, the number of clusters More deterministic No iterative refinement Two categories of algorithms Agglomerative: Start with singleton clusters, continuously merge two clusters at a time to build a bottom-up hierarchy of clusters Divisive: Start with a huge macro-cluster, split it continuously into two groups, generating a top-down hierarchy of clusters

## Slide 24: Agglomerative vs. Divisive Clustering
- Step 0
- Step 1
- Step 2
- Step 3
- Step 4
- b
- d
- c
- e
- a
- a b
- d e
- c d e
- a b c d e
- Step 4
- Step 3
- Step 2
- Step 1
- Step 0
- Agglomerative
- (AGNES)
- Bottom-up
- (merging)
- Divisive
- (DIANA)
- Top-down
- (splitting)
Notes: Agglomerative clustering builds larger groups by merging smaller ones, while divisive clustering breaks larger groups into smaller ones. Both can produce a hierarchy of clusters, but they build it in opposite directions.

## Slide 25: Dendrogram: How Clusters are Merged
- Dendrogram: A Tree Representation of Clusters
- A dendrogram shows the hierarchical structure of clusters
- Each leaf represents an individual data point
- Branches show where clusters are joined
- The height of a merge indicates the distance (dissimilarity) between the clusters being joined
- We can choose the number of clusters by drawing a horizontal cut across the dendrogram
Notes: The dendrogram allows us to examine the data at different levels of detail. For example, a horizontal cut near the bottom produces many small clusters, while a cut higher up produces fewer, larger clusters. A dendrogram shows the hierarchy, and the position of the cut determines how many clusters we obtain. ----------------------------------------------------------------------------- Dendrogram: Decompose a set of data objects into a tree of clusters by multi-level nested partitioning A clustering of the data objects is obtained by cutting the dendrogram at the desired level, then each connected component forms a cluster

## Slide 26: Agglomerative Clustering Algorithm
- AGNES (AGglomerative NESting) (Kaufmann and Rousseeuw, 1990)
- Starts with each data point as a separate cluster
- Repeatedly merges the two closest clusters
- Continues until all points form one cluster (or a stopping condition is met)
- How do we determine which clusters are closest?
- We use a linkage method to calculate the distance between clusters:
- Linkage method
- How distance is measured
- Single link (nearest neighbor)
- Distance between the two closest points
- Complete link (diameter)
- Distance between the two farthest points
- Average link (group average)
- Average distance between all pairs of points
- Centroid link (centroid similarity)
- Distance between the centres of the clusters
Notes: AGNES: Agglomerative Hierarchical Clustering AGNES starts with each point in its own cluster and repeatedly merges the two closest clusters. But once a cluster contains several points, how do we measure its distance from another cluster? We use a linkage method. Different linkage methods measure this distance differently, so they can produce different clustering results. ----------------------------------------------------------------------------- AGNES (AGglomerative NESting) (Kaufmann and Rousseeuw, 1990) Use the single-link method and the dissimilarity matrix Continuously merge nodes that have the least dissimilarity Eventually all nodes belong to the same cluster Agglomerative clustering varies on different similarity measures among clusters Single link (nearest neighbor) Complete link (diameter) Average link (group average) Centroid link (centroid similarity)

## Slide 27: Agglomerative Clustering Algorithm
- Each data point starts as a separate cluster
- The algorithm repeatedly combines the two closest clusters
Notes: Initial clusters: Each data point starts as a separate cluster. Merge closest clusters: The algorithm repeatedly combines the two closest clusters. Larger clusters: Continue merging until the desired clustering level is reached. We begin with each point forming its own cluster. At each step, we identify the two closest clusters and merge them. As the process continues, the number of clusters decreases. The linkage method determines how we measure the distance between clusters.

## Slide 28: Single Link vs. Complete Link in Hierarchical Clustering
- Single link (nearest neighbor)
- The similarity between two clusters is the similarity between their most similar (nearest neighbor) members
- Can form clusters with irregular or elongated shapes
- Sensitive to noise and outliers
- Complete link (diameter)
- The similarity between two clusters is the similarity between their most dissimilar members
- Tends to form compact clusters
- Sensitive to outliers
- X
- X
- X
- X
Notes: With single linkage, we look for the closest pair of points, taking one from each cluster. With complete linkage, we look for the farthest pair. This difference affects which clusters are merged and the shapes of the resulting clusters. Single Linkage – Sensitive to noise and outliers Outliers between two clusters can act as a bridge, causing separate clusters to merge. This is known as the chaining effect. Complete Linkage – Sensitive to distant outliers A distant outlier can increase the measured distance between clusters. This may delay merging clusters that would otherwise be considered close. Both methods can be affected by outliers, but in different ways. Single linkage may connect unrelated clusters, while complete linkage may keep clusters apart because of distant points. ----------------------------------------------------------------------------- Single link (nearest neighbor) The similarity between two clusters is the similarity between their most similar (nearest neighbor) members Local similarity-based: Emphasizing more on close regions, ignoring the overall structure of the cluster Capable of clustering non-elliptical shaped group of objects Sensitive to noise and outliers Complete link (diameter) The similarity between two clusters is the similarity between their most dissimilar members Merge two clusters to form one with the smallest diameter Nonlocal in behavior, obtaining compact shaped clusters Sensitive to outliers

## Slide 29: Agglomerative Clustering: Average vs. Centroid Links
- Average link:
- Measures the average distance between all pairs of points from two different clusters
- Considers all points rather than only the closest or farthest pair
- Provides a balance between single and complete linkage
- Expensive to compute
- Centroid link:
- Calculates the center (mean) of each cluster
- Measures the distance between the two cluster centers
- Uses the overall position of each cluster rather than individual pairs of points
- X
- X
- Ca: Na
- Cb: Nb
- X
- X
Notes: Average linkage: Imagine two clusters containing several points. We calculate the distance between every possible pair of points, taking one point from each cluster, and then calculate the average. This gives us the distance between the clusters. Centroid linkage: Instead of comparing all the points, we find the centre of each cluster and measure the distance between those two centres. ----------------------------------------------------------------------------- Agglomerative clustering with average link Average link: The average distance between an element in one cluster and an element in the other (i.e., all pairs in two clusters) Expensive to compute Agglomerative clustering with centroid link Centroid link: The distance between the centroids of two clusters Group Averaged Agglomerative Clustering (GAAC) Let two clusters and be merged into The new centroid is , where and are the cardinality and centroid of cluster , respectively The similarity measure for GAAC is the average of their distances Average linkage: Imagine two clusters containing several points. We calculate the distance between every possible pair of points, taking one point from each cluster, and then calculate the average. This gives us the distance between the clusters. Centroid linkage: Instead of comparing all the points, we find the centre of each cluster and measure the distance between those two centres. ----------------------------------------------------------------------------- Agglomerative clustering with average link Average link: The average distance between an element in one cluster and an element in the other (i.e., all pairs in two clusters) Expensive to compute Agglomerative clustering with centroid link Centroid link: The distance between the centroids of two clusters Group Averaged Agglomerative Clustering (GAAC) Let two clusters 𝐶_𝑎 and 𝐶_𝑏 be merged into 𝐶_𝑎∪𝐶_𝑏 The new centroid is 𝑐_(𝑎∪𝑏)=(𝑁_𝑎 𝑐_𝑎+𝑁_𝑏 𝑐_𝑏)/(𝑁_𝑎+𝑁_𝑏 ), where 𝑁_𝑎 and 𝑐_𝑎 are the cardinality and centroid of cluster 𝐶_𝑎, respectively The similarity measure for GAAC is the average of their distances

## Slide 30: Divisive Clustering
- DIANA (Divisive Analysis) (Kaufmann and Rousseeuw,1990)
- Starts with all data points in a single cluster
- Repeatedly splits clusters into smaller groups
- Continues until each point forms its own cluster or a stopping condition is met
- DIANA identifies points that are relatively different from the rest of their cluster and separates them to form new groups
- Each data point eventually forms its own cluster
- Clusters are progressively split into smaller groups
Notes: DIANA identifies points that are relatively different from the rest of their cluster and separates them to form new groups. The algorithm must decide which cluster to split and how to split it. Different divisive algorithms use different criteria to make these decisions. ----------------------------------------------------------------------------- DIANA (Divisive Analysis) (Kaufmann and Rousseeuw,1990) Implemented in some statistical analysis packages, e.g., Splus Inverse order of AGNES: Eventually each node forms a cluster on its own Divisive Clustering Is a Top-down Approach The process starts at the root with all the points as one cluster It recursively splits the higher level clusters to build the dendrogram Can be considered as a global approach More efficient when compared with agglomerative clustering

## Slide 31: How Does Divisive Clustering Decide Where to Split
- Two main decisions are involved:
- 1. Which cluster should be split?
- Select a cluster whose points are very different from one another
- For example, choose the cluster with the highest SSE
- 2. How should the cluster be split?
- Divide the selected cluster into smaller groups based on similarity
- Aim to keep similar points together and separate dissimilar points
- When does the algorithm stop?
- When each point forms its own cluster, or
- When a stopping condition is reached (e.g., the desired number of clusters)
Notes: Divisive clustering involves two decisions. First, we choose which cluster to split. One possible approach is to select the cluster whose points are most spread out, using SSE as a measure. Next, we decide how to divide that cluster. For example, we could use a clustering method to separate its points into two smaller groups. Different divisive algorithms use different rules for these decisions. These are general design choices for divisive clustering, not necessarily the exact steps used by DIANA. ----------------------------------------------------------------------------- More on Algorithm Design for Divisive Clustering Choosing which cluster to split Check the sums of squared errors of the clusters and choose the one with the largest value Splitting criterion: Determining how to split One may use Ward’s criterion to chase for greater reduction in the difference in the SSE criterion as a result of a split For categorical data, Gini-index can be used Handling the noise Use a threshold to determine the termination criterion (do not generate clusters that are too small because they contain mainly noises)

## Slide 32: Limitations of Hierarchical Clustering
- Cannot undo previous decisions
- Once two clusters are merged (or a cluster is split), the decision is usually final
- An incorrect decision at an early stage can affect the final clustering results
- Scalability
- Hierarchical clustering can be computationally expensive for large datasets
- It often requires calculating and storing distances between many pairs of data points
- Extensions to hierarchical clustering
- Some methods aim to improve efficiency when working with large datasets
- Others allow clusters to be adjusted or refined to improve clustering quality
Notes: Extensions to Hierarchical Clustering Weakness of the agglomerative & divisive hierarchical clustering methods No revisit: cannot undo any merge/split decisions made before Scalability bottleneck: Each merge/split needs to examine many possible options Time complexity: at least O(n2), where n is the number of total objects

## Slide 33: Outline
- Cluster analysis
- Partitioning methods
- Hierarchical methods
- Density-based and grid-based methods
- DBSCAN: density-based clustering based on connected regions with high density
- STING: A Statistical Information Grid based approach
- Evaluation of clustering

## Slide 34: Density-Based Clustering Methods
- Identify clusters as dense regions containing many nearby data points
- Connect neighbouring dense regions to form clusters, even if they have irregular shapes
- Separate clusters using areas with few or no data points
- Can identify isolated points in low-density regions as noise (outliers)
- Example: DBSCAN (Density-Based Spatial Clustering of Applications with Noise)
Notes: Imagine data points scattered across an area. Some regions contain many points close together, while others contain very few. Density-based clustering identifies the crowded regions as clusters. These regions do not need to be circular; they can have irregular shapes. Points that are isolated from these dense regions may be treated as noise rather than forced into a cluster. Notice that the two clusters are curved rather than circular. Density-based methods can identify these shapes because they connect neighbouring points in dense regions. The grey crosses represent isolated points that do not belong to either cluster. DBSCAN can identify these as noise rather than forcing them into a cluster. DBSCAN identifies clusters based on density connectivity, not simply because points are close together. ----------------------------------------------------------------------------- Clustering based on density (a local cluster criterion), such as density-connected points Major features: Discover clusters of arbitrary shape Handle noise One scan (only examine the local region to justify density) Need density parameters as termination condition

## Slide 35: DBSCAN: A Density-Based Spatial Clustering Algorithm
- DBSCAN (M. Ester, H.-P. Kriegel, J. Sander, and X. Xu, KDD’96)
- Finds clusters by connecting points in dense regions
- Can discover clusters with irregular shapes and identify noise
- Uses two parameters to determine whether a region is dense
- Eps (ε): Maximum radius of the neighborhood
- MinPts: Minimum number of points required within the Eps neighbourhood of a point, including the point itself
- MinPts = 5
- Eps = 1 cm
- p
- q
- Core
- Border
- Outlier
- Border point: in cluster but neighborhood is not dense
- Outlier/noise: not in a cluster
- Core point: dense neighborhood
- Types of points in DBSCAN:
- Core point: Has at least MinPts points within its Eps neighbourhood, including itself
- Border point: Has fewer than MinPts points in its neighbourhood but lies within the Eps neighbourhood of a core point
- Noise point: Is neither a core point nor a border point
Notes: Eps (ε): The maximum distance used to identify neighbouring points. MinPts: The minimum number of points required within the Eps neighbourhood, including the point itself. Imagine drawing a circle of radius Eps around each point. If the circle contains enough points (MinPts), the point is a core point. If it does not contain enough points but is close enough to a core point, it is a border point. If neither condition applies, it is classified as noise. For example, with MinPts = 4, a point needs at least three other points within its Eps neighbourhood to qualify as a core point. A border point must be within Eps distance of a core point, not simply near the cluster. So, a border point belongs to a cluster but cannot expand the cluster further, unlike a core point. ----------------------------------------------------------------------------- DBSCAN (M. Ester, H.-P. Kriegel, J. Sander, and X. Xu, KDD’96) Discovers clusters of arbitrary shape: Density-Based Spatial Clustering of Applications with Noise A density-based notion of cluster A cluster is defined as a maximal set of density-connected points Two parameters: Eps (ε): Maximum radius of the neighborhood MinPts: Minimum number of points in the Eps-neighborhood of a point The Eps(ε)-neighborhood of a point q: NEps(q): {p belongs to D | dist(p, q) ≤ Eps}

## Slide 36: DBSCAN: Connecting Points Based on Density
- Directly density-reachable:
- Point p is directly density-reachable from point q if:
- p is within the Eps neighbourhood of q
- q is a core point
- Density-reachable:
- Point p is density-reachable from q if there is a chain of points connecting q to p
- Each step in the chain starts from a core point
- Density-connected:
- Two points (q and p) are density-connected if they are both density-reachable from the same core point (o).
- Note: All three relationships are defined based on the selected Eps and MinPts values
- p
- q
- p2
- MinPts = 5
- Eps = 1 cm
- p
- q
- p
- q
- o
Notes: Directly density-reachable: Imagine Q is a core point. Any point within its Eps neighbourhood is directly density-reachable from Q, including border points. Density-reachable: We can move from one core point to another, gradually expanding the cluster. The last point in the chain may be a border point. Density-connected: Two points do not need to be close to each other. They can belong to the same cluster if both are density-reachable from a common core point. Density-reachability is not always symmetric. For example, if Q is a core point and P is a border point: P can be directly density-reachable from Q. Q is not directly density-reachable from P, because P is not a core point. This is why DBSCAN distinguishes between density-reachability and density-connectivity. DBSCAN builds clusters by connecting core points and including border points that can be reached from them. Eps determines which points are neighbours. MinPts determines which points qualify as core points. First, identify the core points to start forming clusters. Then, use the density relationships (directly density-reachable, density-reachable, and density-connected) to understand how clusters expand and which points belong to the same cluster. Their roles are explained as follows: Directly density-reachable: Determines which neighbouring points can be added directly from a core point. Density-reachable: Determines which additional points can be reached through a chain of core points, allowing the cluster to expand. Density-connected: Helps explain why points reached through different paths can belong to the same cluster. ----------------------------------------------------------------------------- Directly density-reachable: A point p is directly density-reachable from a point q w.r.t. Eps (ε), MinPts if p belongs to NEps(q) core point condition: |NEps (q)| ≥ MinPts Density-reachable: A point p is density-reachable from a point q w.r.t. Eps, MinPts if there is a chain of points , , such that is directly density-reachable from Density-connected: A point p is density-connected to a point q w.r.t. Eps, MinPts if there is a point o such that both p and q are density-reachable from o w.r.t. Eps and MinPts Directly density-reachable: Imagine Q is a core point. Any point within its Eps neighbourhood is directly density-reachable from Q, including border points. Density-reachable: We can move from one core point to another, gradually expanding the cluster. The last point in the chain may be a border point. Density-connected: Two points do not need to be close to each other. They can belong to the same cluster if both are density-reachable from a common core point. Density-reachability is not always symmetric. For example, if Q is a core point and P is a border point: P can be directly density-reachable from Q. Q is not directly density-reachable from P, because P is not a core point. This is why DBSCAN distinguishes between density-reachability and density-connectivity. DBSCAN builds clusters by connecting core points and including border points that can be reached from them. Eps determines which points are neighbours. MinPts determines which points qualify as core points. First, identify the core points to start forming clusters. Then, use the density relationships (directly density-reachable, density-reachable, and density-connected) to understand how clusters expand and which points belong to the same cluster. Their roles are explained as follows: Directly density-reachable: Determines which neighbouring points can be added directly from a core point. Density-reachable: Determines which additional points can be reached through a chain of core points, allowing the cluster to expand. Density-connected: Helps explain why points reached through different paths can belong to the same cluster. ----------------------------------------------------------------------------- Directly density-reachable: A point p is directly density-reachable from a point q w.r.t. Eps (ε), MinPts if p belongs to NEps(q) core point condition: |NEps (q)| ≥ MinPts Density-reachable: A point p is density-reachable from a point q w.r.t. Eps, MinPts if there is a chain of points 𝑝_1, …, 𝑝_𝑛, 𝑝_1=𝑞, 𝑝_𝑛= 𝑝 such that 𝑝_𝑖+1 is directly density-reachable from 𝑝_𝑖 Density-connected: A point p is density-connected to a point q w.r.t. Eps, MinPts if there is a point o such that both p and q are density-reachable from o w.r.t. Eps and MinPts

## Slide 37: DBSCAN: The Algorithm
- Select an unvisited point and examine its Eps neighbourhood
- Check whether it is a core point:
- If yes, start a new cluster
- If no, temporarily mark it as noise
- Expand the cluster:
- Add all points within the Eps neighbourhood of the core point (directly density-reachable points)
- If any of these points are also core points, expand the cluster through their neighbours (density-reachable points)
- Continue until no more points can be added
- Repeat until all points have been visited
- Core
- Border
- Outlier
- Border point: in cluster but neighborhood is not dense
- Outlier/noise: not in a cluster
- Core point: dense neighborhood
- Cluster expansion stops at border points
Notes: Example using the figure: 1. Start with A: We select point A and discover that it is a core point. We start a new cluster and add its neighbours, including B (directly density-reachable from A). 2. Expand through B: Since B is also a core point, we examine its Eps neighbourhood and add its neighbours, including C. C is directly density-reachable from B and density-reachable from A through B. 3. Reach C (border point): C belongs to the cluster but cannot expand it further because it is not a core point. 4. What about D? Although D is within Eps of C, it cannot be added through C because C is a border point. Therefore, the expansion stops at C. 5. Continue the algorithm: Once no more points can be added, DBSCAN selects another unvisited point and repeats the process to discover other clusters. Important concepts: Directly density-reachable: A point is within the Eps neighbourhood of a core point (e.g., B from A, or C from B). Density-reachable: A point can be reached through a chain of core points (e.g., C from A through B). Density-connected: Points reached through the same cluster expansion are density-connected because they are density-reachable from a common core point. Additional notes: Core points expand clusters; border points belong to clusters but cannot expand them. A point initially marked as noise may later become a border point if it is found within the Eps neighbourhood of a core point. D could still join the cluster if it were reachable through another core point not shown in the figure. Density-reachability tells us how to expand a cluster, while density-connectedness explains why different points can belong to the same cluster. Key takeaway: DBSCAN expands clusters through core points, includes reachable border points, and stops expanding when no more points can be reached through core points. ----------------------------------------------------------------------------- Algorithm Arbitrarily select a point p Retrieve all points density-reachable from p w.r.t. Eps and MinPts If p is a core point, a cluster is formed If p is a border point, no points are directly density-reachable from p, and DBSCAN visits the next point of the database Continue the process until all of the points have been processed Computational complexity If a spatial index is used, the computational complexity of DBSCAN is , where n is the number of database objects Otherwise, the complexity is O(n2) Example using the figure: 1. Start with A: We select point A and discover that it is a core point. We start a new cluster and add its neighbours, including B (directly density-reachable from A). 2. Expand through B: Since B is also a core point, we examine its Eps neighbourhood and add its neighbours, including C. C is directly density-reachable from B and density-reachable from A through B. 3. Reach C (border point): C belongs to the cluster but cannot expand it further because it is not a core point. 4. What about D? Although D is within Eps of C, it cannot be added through C because C is a border point. Therefore, the expansion stops at C. 5. Continue the algorithm: Once no more points can be added, DBSCAN selects another unvisited point and repeats the process to discover other clusters. Important concepts: Directly density-reachable: A point is within the Eps neighbourhood of a core point (e.g., B from A, or C from B). Density-reachable: A point can be reached through a chain of core points (e.g., C from A through B). Density-connected: Points reached through the same cluster expansion are density-connected because they are density-reachable from a common core point. Additional notes: Core points expand clusters; border points belong to clusters but cannot expand them. A point initially marked as noise may later become a border point if it is found within the Eps neighbourhood of a core point. D could still join the cluster if it were reachable through another core point not shown in the figure. Density-reachability tells us how to expand a cluster, while density-connectedness explains why different points can belong to the same cluster. Key takeaway: DBSCAN expands clusters through core points, includes reachable border points, and stops expanding when no more points can be reached through core points. ----------------------------------------------------------------------------- Algorithm Arbitrarily select a point p Retrieve all points density-reachable from p w.r.t. Eps and MinPts If p is a core point, a cluster is formed If p is a border point, no points are directly density-reachable from p, and DBSCAN visits the next point of the database Continue the process until all of the points have been processed Computational complexity If a spatial index is used, the computational complexity of DBSCAN is 𝑂(𝑛 log⁡𝑛), where n is the number of database objects Otherwise, the complexity is O(n2)

## Slide 38: DBSCAN Is Sensitive to the Setting of Parameters
- Ack. Figures from G. Karypis, E.-H. Han, and V. Kumar, COMPUTER, 32(8), 1999
Notes: The Effect of Eps and MinPts 1. Eps (Neighbourhood Radius) Too small: Few points are considered neighbours, resulting in more noise and possibly fragmented clusters. Too large: More points become neighbours, potentially merging separate clusters. Small Eps -> Suitable Eps -> Large Eps More noise / fragmented clusters -> Meaningful clusters -> Clusters may merge 2. MinPts (Minimum Number of Points) Too low: Sparse regions may be identified as clusters, including groups formed by noise. Too high: Fewer points qualify as core points, potentially leaving more points classified as noise. Eps: Imagine drawing a circle around each point. A small circle includes fewer neighbours, making it harder to identify dense regions. A large circle includes more neighbours, making it easier for separate groups to become connected. MinPts: This parameter controls how many points are needed to consider a region dense. A low value makes it easier for points to qualify as core points, while a high value makes the requirement stricter. Both parameters work together. For example, increasing Eps while keeping MinPts fixed generally makes it easier for points to qualify as core points.

## Slide 39: Grid-Based Clustering Methods
- Grid-Based Clustering:
- Divide the data space into a fixed number of grid cells
- Count the number of data points in each cell
- Identify clusters by grouping neighbouring cells that meet certain criteria (e.g., high density)
- Can be efficient because clustering is performed on cells rather than individual data points
- Features and challenges of a typical grid-based algorithm
- Results depend on the grid size:
- Small cells: More detail, but more cells to process
- Large cells: Faster processing, but some cluster details may be lost
- Less effective for high-dimensional data because the number of possible cells increases rapidly
- Examples: STING and CLIQUE
Notes: Imagine placing a grid over a scatterplot. Instead of examining every point individually, we examine the cells. For example, we can count how many points fall inside each cell and identify neighbouring cells containing many points as clusters. This can make clustering more efficient, especially for large datasets. However, the grid size affects the results. If the cells are too large, separate groups may appear together. If they are too small, a single group may be divided across many cells. One important distinction Grid-based clustering and density-based clustering can both use density, but they differ in how they process the data. Grid-based clustering simplifies the problem by analysing groups of points within cells instead of processing every point individually during clustering. ----------------------------------------------------------------------------- Grid-Based Clustering: Explore multi-resolution grid data structure in clustering Partition the data space into a finite number of cells to form a grid structure Find clusters (dense regions) from the cells in the grid structure Features and challenges of a typical grid-based algorithm Efficiency and scalability: # of cells << # of data points Uniformity: Uniform, hard to handle highly irregular data distributions Locality: Limited by predefined cell sizes, borders, and the density threshold Curse of dimensionality: Hard to cluster high-dimensional data Methods: STING CLIQUE

## Slide 40: STING: A Statistical Information Grid Approach
- STING (Statistical Information Grid) (Wang, Yang and Muntz, VLDB’97)
- Divides the data space into rectangular grid cells
- Organises the cells into a hierarchical structure, with multiple levels of detail (resolution)
- Each cell at a higher level contains several smaller cells from the level below
- Stores statistical information about the data points within each cell
Notes: STING divides the data space into rectangular cells, similar to the grid-based approach introduced in the previous slide. However, instead of using only one grid, STING uses multiple levels of grids. Higher levels: Contain larger cells that provide a general overview of the data. Lower levels: Contain smaller cells that provide more detail. For example, imagine dividing a city into districts, then neighbourhoods, and finally individual blocks. Each level provides a different amount of detail. The diagram shows this hierarchical organisation. Each larger cell is divided into smaller cells at the next level. STING also stores statistical information about the points in each cell, such as the number of points and their average values. STING organises data into multiple levels of grid cells, allowing it to examine the data at different levels of detail. ----------------------------------------------------------------------------- STING (Statistical Information Grid) (Wang, Yang and Muntz, VLDB’97) The spatial area is divided into rectangular cells at different levels of resolution, and these cells form a tree structure A cell at a high level contains a number of smaller cells of the next lower level

## Slide 41: STING: A Statistical Information Grid Approach
- Each grid cell stores statistical information about the data , including:
- count, mean, standard deviation, minimum, maximum, and data distribution.
- Statistics at higher levels are calculated by combining information from smaller cells at lower levels
- This allows STING to analyse data without repeatedly examining every individual point
Notes: Imagine a grid covering a city, where each cell contains information about house prices. Instead of storing only the individual house prices, STING also stores summary statistics for each cell, such as the number of houses and their average price. When we move to a larger cell containing several smaller cells, we can combine their statistics to obtain a summary for the larger area. For example, if one cell contains 10 houses and another contains 20, we cannot simply average their two mean prices. We must account for the number of houses in each cell (weighted mean). This makes STING efficient because it can use previously calculated statistics rather than processing all the original data points again. STING stores summary statistics in grid cells and combines them across levels to support efficient data analysis. ----------------------------------------------------------------------------- Statistical information of each cell is calculated and stored beforehand and is used to answer queries Parameters of higher level cells can be easily calculated from that of lower level cell, including count, mean, s(standard deviation), min, max type of distribution—normal, uniform, etc.

## Slide 42: Query Processing in STING and Its Analysis
- To process a region query
- Start at the highest level of the grid hierarchy
- Examine cell statistics to identify cells that satisfy the query conditions
- Move to lower levels to examine the relevant cells in more detail
- Repeat until the required level of detail is reached
- Advantages
- Efficient: Processes grid cells using stored statistics rather than examining every data point
- Scalable: Can handle large datasets efficiently
- Easy to update: Cell statistics can be updated when data changes
- Disadvantages
- Approximate results: Using summary statistics may reduce accuracy
- Grid dependency: Results depend on the size and structure of the grid cells
Notes: Imagine we want to identify areas of a city with high average house prices. STING first examines statistics for large areas. It then moves to smaller cells within areas that meet the query conditions. This allows it to focus on relevant regions instead of examining every individual house. However, because STING relies on stored summaries, its results may be approximate rather than exact. ----------------------------------------------------------------------------- To process a region query Start at the root and proceed to the next lower level, using the STING index Calculate the likelihood that a cell is relevant to the query at some confidence level using the statistical information of the cell Only children of likely relevant cells are recursively explored Repeat this process until the bottom layer is reached Advantages Query-independent, easy to parallelize, incremental update Efficiency: Complexity is O(K) K: # of grid cells at the lowest level, and K << N (i.e., # of data points) Disadvantages Its probabilistic nature may imply a loss of accuracy in query processing

## Slide 43: Outline
- Cluster analysis
- Partitioning methods
- Hierarchical methods
- Density-based and grid-based methods
- Evaluation of clustering
- Assessing clustering tendency
- Determining the number of clusters
- Measuring clustering quality:
- Extrinsic methods
- Intrinsic methods

## Slide 44: Evaluation of Clustering: Basic Concepts
- Evaluation of clustering
- Assess the feasibility of clustering analysis on a data set
- Evaluate the quality of the results generated by a clustering method
- Major issues on clustering assessment and validation
- Clustering Tendency: Does the dataset contain meaningful groups, or are the points randomly distributed?
- Number of Clusters: How many clusters should we create to represent the data appropriately?
- Clustering Quality: How well do the resulting clusters represent the underlying structure of the data?
Notes: Before applying a clustering algorithm, we should consider whether the data actually contains meaningful groups. Otherwise, the algorithm may create clusters even when no natural groups exist. Next, we need to determine an appropriate number of clusters. Too few may combine different groups, while too many may split meaningful groups into smaller ones. Finally, we evaluate the clustering results to determine whether the clusters are meaningful and well separated. ----------------------------------------------------------------------------- Evaluation of clustering Assess the feasibility of clustering analysis on a data set Evaluate the quality of the results generated by a clustering method Major issues on clustering assessment and validation Clustering tendency: assessing the suitability of clustering: whether the data has any inherent grouping structure Determining the Number of Clusters: determining for a dataset the right number of clusters that may lead to a good quality clustering Clustering quality evaluation: evaluating the quality of the clustering results

## Slide 45: Clustering Tendency: Does the Data Have Natural Groups?
- Measures whether a dataset contains meaningful groups or is randomly distributed
- Helps determine whether clustering is appropriate for the dataset
- Common approaches include:
- Visualization: Use scatterplots to identify possible groups in the data
- Distance Distribution: Examine the distances between pairs of points
- Many small distances may indicate nearby groups of points, while larger distances may indicate separation between groups
- Hopkins Statistic: Measures whether the data is more clustered than randomly distributed data
Notes: Clustering algorithms can produce clusters even when the data does not contain meaningful groups. For example, K-Means will divide a dataset into K clusters even if the points are uniformly distributed. Before clustering, we should therefore check whether the data shows a natural tendency to form groups. Before applying clustering, we should ask whether the data naturally forms groups. For example, if we group students based on their programming and mathematics skills, we might find clear groups of students with similar abilities. However, if their skills vary gradually without clear separation, the data may not have natural clusters. Distance Distribution If the data contains distinct clusters, we may observe two patterns: - Smaller distances: Between points within the same cluster. - Larger distances: Between points belonging to different clusters. However, this pattern is not guaranteed. Distance distributions provide clues about clustering tendency but cannot confirm the presence of clusters on their own. Hopkins Statistic: Compares distances involving actual data points with distances involving randomly generated points. A value close to 0.5 suggests randomly distributed data. A value close to 1 suggests a strong clustering tendency. A value close to 0 suggests regularly spaced data rather than clusters. These interpretations assume the common Hopkins statistic convention; some implementations use the opposite formulation. The Hopkins Statistic checks whether the data points are naturally grouped together or randomly distributed. It does this by comparing the distances of actual data points with those of randomly generated points. If actual points are generally closer to one another, the data is more likely to contain clusters. ----------------------------------------------------------------------------- Assess the suitability of clustering Whether the data has any “inherent grouping structure” — non-random structure that may lead to meaningful clusters Determine clustering tendency or clusterability A hard task because there are so many different definitions of clusters Different definitions: Partitioning, hierarchical, density-based and graph-based Even fixing a type, still hard to define an appropriate null model for a data set There are some clusterability assessment methods, such as Spatial histogram: Contrast the histogram of the data with that generated from random samples Distance distribution: Compare the pairwise point distance from the data with those from the randomly generated samples Hopkins Statistic: A sparse sampling test for spatial randomness

## Slide 46: Determining the Number of Clusters
- The number of clusters affects how the data is grouped:
- Too few clusters: Different groups may be combined, hiding meaningful patterns
- Too many clusters: Meaningful groups may be divided into smaller, unnecessary clusters
- The goal is to find a suitable number of clusters that represents the underlying structure of the data
- Two undesirable extremes
- The whole data set is one cluster: No value of clustering
- Treating each point as a cluster: No data summarization
Notes: Consider a dataset that naturally contains three groups. If we choose K = 1, all points are placed in one cluster, and we lose the differences between the groups. If we choose K = 3, we may capture the three natural groups. If we choose K = N (the number of data points), every point forms its own cluster, which provides little useful grouping. The challenge is finding a balance between having too few and too many clusters. ----------------------------------------------------------------------------- The appropriate number of clusters controls the proper granularity of cluster analysis Finding a good balance between compressibility and accuracy in cluster analysis Two undesirable extremes The whole data set is one cluster: No value of clustering Treating each point as a cluster: No data summarization

## Slide 47: Finding the Number of Clusters: the Elbow Method
- Using the Elbow Method with K-Means:
- Run K-Means with different values of K
- Calculate the average SSE for each K
- Plot SSE against the number of clusters (K)
- Look for the elbow point, where the decrease in SSE starts to slow down
- Select the K at the elbow as a possible suitable number of clusters
- Note: The elbow method is a guideline; the best K is not always obvious
Notes: This slide introduces a practical way to estimate a suitable number of clusters using Sum of Squared Errors (SSE). Average SSE is the total SSE divided by the number of data points. It represents the average squared distance of points from their cluster centres. We can use either total SSE or average SSE. Both produce the same elbow because the number of data points does not change. As K increases, SSE generally decreases because the data is divided into more clusters, allowing points to be closer to their cluster centres. However, adding more clusters does not always provide a meaningful improvement. In the graph, SSE decreases rapidly at first, but after K = 3, the improvement becomes smaller. This creates an elbow shape. Therefore, K = 3 is a reasonable choice for this example. Why not K = 2? Because increasing K from 2 to 3 still reduces SSE considerably. After K = 3, the improvement becomes smaller, so adding more clusters may not be worthwhile. One caveat: the elbow method is subjective. If the curve does not have a clear bend, different people may reasonably select different values of K. Important limitation The elbow is not always clearly visible. Some datasets produce a smooth curve without an obvious turning point. In such cases, the elbow method may not provide a clear answer, and other evaluation measures may be needed. ----------------------------------------------------------------------------- The right number of clusters often depends on the distribution's shape and scale in the data set, as well as the clustering resolution required by the user Methods for determining the number of clusters An empirical method # of clusters: for a dataset of n points (e.g., n = 200, k = 10) Each cluster is expected to have about points Use the turning point in the curve of the sum of within cluster variance with respect to the # of clusters Increasing the # of clusters can help reduce the sum of within-cluster variance of each cluster But splitting a cohesive cluster gives only a small reduction This slide introduces a practical way to estimate a suitable number of clusters using Sum of Squared Errors (SSE). Average SSE is the total SSE divided by the number of data points. It represents the average squared distance of points from their cluster centres. We can use either total SSE or average SSE. Both produce the same elbow because the number of data points does not change. As K increases, SSE generally decreases because the data is divided into more clusters, allowing points to be closer to their cluster centres. However, adding more clusters does not always provide a meaningful improvement. In the graph, SSE decreases rapidly at first, but after K = 3, the improvement becomes smaller. This creates an elbow shape. Therefore, K = 3 is a reasonable choice for this example. Why not K = 2? Because increasing K from 2 to 3 still reduces SSE considerably. After K = 3, the improvement becomes smaller, so adding more clusters may not be worthwhile. One caveat: the elbow method is subjective. If the curve does not have a clear bend, different people may reasonably select different values of K. Important limitation The elbow is not always clearly visible. Some datasets produce a smooth curve without an obvious turning point. In such cases, the elbow method may not provide a clear answer, and other evaluation measures may be needed. ----------------------------------------------------------------------------- The right number of clusters often depends on the distribution's shape and scale in the data set, as well as the clustering resolution required by the user Methods for determining the number of clusters An empirical method # of clusters: 𝑘≈√(𝑛/2) for a dataset of n points (e.g., n = 200, k = 10) Each cluster is expected to have about √2𝑛 points Use the turning point in the curve of the sum of within cluster variance with respect to the # of clusters Increasing the # of clusters can help reduce the sum of within-cluster variance of each cluster But splitting a cohesive cluster gives only a small reduction

## Slide 48: Measuring Clustering Quality
- Clustering Evaluation: Evaluating how good the clustering results are
- No commonly recognized best suitable measure in practice
- Intrinsic Evaluation (Internal)
- Evaluates clustering using the data itself, without known class labels
- Good clusters generally have high similarity within clusters and low similarity between clusters
- Example: Silhouette Coefficient
- Extrinsic Evaluation (External)
- Compares clustering results with known class labels or a reference grouping (may be defined by a domain expert).
- Measures how closely the clusters match the expected groups
- Example: Adjusted Rand Index (ARI)
Notes: Intrinsic evaluation: We do not know the correct groups, so we evaluate how well the points are grouped based on their distances or similarities. Extrinsic evaluation: We already have reference labels (e.g. known categories) and want to check how closely the clustering results match them. For example, imagine clustering students based on their study habits: Intrinsic: Are students within each cluster similar, and are the clusters sufficiently different? Extrinsic: If we already know students' learning-style categories, how closely do the resulting clusters match those categories? Key distinction: Intrinsic evaluation does not require reference labels; extrinsic evaluation does. ----------------------------------------------------------------------------- Clustering Evaluation: Evaluating how good the clustering results are No commonly recognized best suitable measure in practice Extrinsic vs. intrinsic methods: depending on whether ground truth is used Ground truth: the ideal clustering built by using human experts Extrinsic: Supervised, employ criteria not inherent to the dataset Compare a clustering against prior or expert-specified knowledge (i.e., the ground truth) using certain clustering quality measure Intrinsic: Unsupervised, criteria derived from data itself Evaluate the goodness of a clustering by considering how well the clusters are separated and how compact the clusters are (e.g., silhouette coefficient)
