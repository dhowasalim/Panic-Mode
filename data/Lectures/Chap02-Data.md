# Chap02 - Data

## Slide 1: Chapter 2.
- Data, Measurements, and Data Preprocessing

## Slide 2: Outline
- Data Types
- Statics of Data
- Similarity and Distance Measures
- Data Quality, Data Cleaning and Data Integration
- Data Transformation
- Dimensionality Reduction
- Summary

## Slide 3: Types of Data Sets: (1) Record Data
- Relational records
- Relational tables, highly structured
- Data matrix, e.g., numerical matrix, crosstabs

## Slide 4: Types of Data Sets: (1) Record Data (cont.)
- Transaction data
- Document data: Term-frequency vector (matrix) of text documents

## Slide 5: Types of Data Sets: (2) Graphs and Networks
- Transportation network
- World Wide Web
- Molecular Structures
- Social or information networks

## Slide 6: Types of Data Sets: (3) Ordered Data
- Video data: sequence of images
- Temporal data: time-series
- Sequential Data: transaction sequences
- Genetic sequence data
Notes: Transaction sequence = a series of transactions ordered over time, where we are interested in patterns in what happens first, next, and later.

## Slide 7: Types of Data Sets: (4) Spatial, image and multimedia Data
- Spatial data: maps
- Image data:
- Video data:
Notes: Spatial data describes objects or phenomena associated with locations or areas in geographic space

## Slide 8: Data Objects
- Data sets are made up of data objects
- A data object represents an entity
- Examples:
- sales database: customers, store items, sales
- medical database: patients, treatments
- university database: students, professors, courses
- Also called samples , examples, instances, data points, objects, tuples
- Data objects are described by attributes
- Database rows → data objects; columns → attributes

## Slide 9: Attributes
- Attribute (or dimensions, features, variables)
- A data field, representing a characteristic or feature of a data object.
- E.g., customer _ID, name, address
- Types:
- Nominal (e.g., red, blue)
- Binary (e.g., {true, false})
- Ordinal (e.g., {freshman, sophomore, junior, senior})
- Numeric: quantitative
- Interval-scaled: 100○C is interval scales
- Ratio-scaled: 100○K is ratio scaled since it is twice as high as 50 ○K
- Discrete vs. Continuous Attributes

## Slide 10: Attribute Types
- Nominal: categories, states, or “names of things”
- Hair_color = {auburn, black, blond, brown, grey, red, white}
- marital status, occupation, ID numbers, zip codes
- Binary
- Nominal attribute with only 2 states (0 and 1)
- Symmetric binary: both outcomes equally important
- e.g., gender
- Asymmetric binary: outcomes not equally important.
- e.g., medical test (positive vs. negative)
- Convention: assign 1 to most important outcome (e.g., HIV positive)
- Ordinal
- Values have a meaningful order (ranking) but magnitude between successive values is not known
- Size = {small, medium, large}, grades, army rankings

## Slide 11: Numeric Attribute Types
- Quantity (integer or real-valued)
- Interval
- Measured on a scale of equal-sized units
- Values have order
- E.g., temperature in C˚or F˚, calendar dates
- No true zero-point
- Ratio
- Inherent zero-point
- We can speak of values as being an order of magnitude larger than the unit of measurement (10 K˚ is twice as high as 5 K˚).
- e.g., temperature in Kelvin, length, counts, monetary quantities
Notes: 0°C does not mean "no temperature." It is simply a point chosen on the Celsius scale. Because zero isn't a true zero, ratios don't make sense: 20°C is not twice as hot as 10°C. You can see why if you convert them to Fahrenheit: 10°C = 50°F 20°C = 68°F If "twice as hot" were meaningful, it shouldn't disappear when we change the measurement scale. So with interval data: Differences are meaningful; ratios are not. 0 K = absolute zero (absence of temperature) A simple way to know the distinction is to ask: "Does zero mean none of the quantity?" If no → likely intervalIf yes → likely ratio

## Slide 12: Discrete vs. Continuous Attributes
- Discrete Attribute
- Has only a finite or countably infinite set of values
- E.g., zip codes, profession, or the set of words in a collection of documents
- Sometimes, represented as integer variables
- Note: Binary attributes are a special case of discrete attributes
- Continuous Attribute
- Has real numbers as attribute values
- E.g., temperature, height, or weight
- Practically, real values can only be measured and represented using a finite number of digits
- Continuous attributes are typically represented as floating-point variables
Notes: Discrete = separate, countable possible values.Continuous = can theoretically take any value within a range Discrete data is usually counted. Continuous data is usually measured.

## Slide 13: Outline
- Data Types
- Statics of Data
- Measuring the Central Tendency
- Measuring the Dispersion of Data
- Covariance and Correlation Analysis
- Graphic Displays of Basic Statics of Data
- Similarity and Distance Measures
- Data Quality, Data Cleaning and Data Integration
- Data Transformation
- Dimensionality Reduction
- Summary

## Slide 14: Measuring the Central Tendency: (1) Mean
- Mean (algebraic measure) (sample vs. population):
- Note: n is sample size and N is population size.
- Weighted arithmetic mean:
- Trimmed mean:
- Chopping extreme values (e.g., Olympics gymnastics score computation)
Notes: An example of weighted arithmetic mean is calculating a course grade.

## Slide 15: Measuring the Central Tendency: (2) Median
- Median:
- The median is the value that divides an ordered dataset into two equal halves.
- Method of calculation depends on the form in which the data are presented:
- Ungrouped data: Middle value if odd number of values, or average of the middle two values otherwise
- Odd: 1, 2, 3, 4, 5 -> 3
- Even: 1, 2, 3, 4, 5, 6 -> 3.5
- Frequency data: cumulative frequencies are used to identify the observation containing the median.

## Slide 16: Measuring the Central Tendency: (3) Mode
- Mode: Value that occurs most frequently in the data
- Unimodal
- Multi-modal
- Bimodal
- Trimodal
Notes: A dataset can have more than one mode if several values have the same highest frequency. On a graph, this often appears as several peaks. The peak represents where observations are most concentrated.

## Slide 17: Symmetric vs. Skewed Data
- Median, mean and mode of symmetric, positively and negatively skewed data
- positively skewed
- negatively skewed
- symmetric
Notes: Right-Skewed / Positively Skewed: The tail of the distribution extends toward the higher values (to the right on a standard X-axis). Left-Skewed / Negatively Skewed: The tail extends toward the lower values (to the left).

## Slide 18: Properties of Normal Distribution Curve
- ← — ————Represent data dispersion, spread — ————→
- Represent central tendency
Notes: A distribution shows us where the data is concentrated and how spread out it is A normal distribution is a common pattern where most observations are around the centre, and fewer observations appear as we move further away from the centre. Standard deviation tells us how spread out the data is around the mean

## Slide 19: Measures Data Distribution: Variance and Standard Deviation
- Variance and standard deviation (sample: s, population: σ)
- Variance: (algebraic, scalable computation)
- The variance of a random variable X provides a measure of how much the value of X deviates from the mean or expected value of X:
- Where σ2 is the variance of X, µ is the mean, and µ = E[X] is the expected value of X
- Standard deviation s (or σ) is the square root of variance s2 (or σ2)
Notes: When we look at a dataset, knowing the average alone doesn't tell us everything. We also want to know how the values are distributed around that average A small standard deviation means most values are close to the average. A large standard deviation means the values are more spread out.

## Slide 20: Correlation between Two Numerical Variables
- Correlation between two variables X1 and X2 is the standard covariance, obtained by normalizing the covariance with the standard deviation of each variable
- σ1 and σ2 are the respective standard deviation of X1 and X2
- If ρ12 > 0: A and B are positively correlated (X1’s values increase as X2’s)
- The higher, the stronger correlation
- If ρ12 = 0: independent (under the same assumption as discussed in co-variance)
- If ρ12 < 0: negatively correlated
Notes: The assumption here is that the relationship is linear

## Slide 21: Visualizing Changes of Correlation Coefficient
- Correlation coefficient value range: [–1, 1]
- A set of scatter plots shows sets of points and their correlation coefficients changing from –1 to 1

## Slide 22: Graphic Displays of Basic Statistical Descriptions
- Boxplot: graphic display of five-number summary
- Histogram: x-axis are values, y-axis represents frequencies
- Scatter plot: each pair of values is a pair of coordinates and plotted as points in the plane

## Slide 23: Measuring the Dispersion of Data: Quartiles & Boxplots
- Quartiles: Q1 (25th percentile), Q3 (75th percentile)
- Inter-quartile range: IQR = Q3 – Q1
- Five number summary: min, Q1, median, Q3, max
- Boxplot: Data is represented with a box
- Q1, Q3, IQR: The ends of the box are at the first and third quartiles, i.e., the height of the box is IQR
- Median (Q2) is marked by a line within the box
- Whiskers: two lines outside the box extended to Minimum and Maximum
- Outliers: points beyond a specified outlier threshold, plotted individually
- Outlier: usually, a value higher/lower than 1.5 x IQR
Notes: Lower boundary=Q1−1.5(IQR) Upper boundary=Q3+1.5(IQR)

## Slide 24: Histogram Analysis
- Histogram: Graph display of tabulated frequencies, shown as bars
- Differences between histograms and bar charts
- Histogram
- Bar chart
- Histogram
- Bar Chart
- Main purpose
- Shows the distribution of a variable
- Compares different categories
- Type of data
- Quantitative (numerical) data grouped into bins
- Categorical data
- X-axis
- Numerical intervals or bins
- Categories
- Order of bars
- Bars have a fixed numerical order and generally cannot be reordered
- Bars can be reordered
- Spacing between bars
- Bars usually touch because the intervals are continuous
- Bars are usually separated by gaps
- frequency/
- value
- The area of the bar represents frequency; this is especially important when bin widths are unequal
- The height of the bar represents the value

## Slide 25: Histograms Often Tell More than Boxplots
- The two histograms shown in the left may have the same boxplot representation
- The same values for: min, Q1, median, Q3, max
- But they have rather different data distributions

## Slide 26: Scatter plot
- Provides a first look at bivariate data to see clusters of points, outliers, etc.
- Each pair of values is treated as a pair of coordinates and plotted as points in the plane

## Slide 27: Positively and Negatively Correlated Data
- The left half fragment is positively correlated
- The right half is negative correlated

## Slide 28: Uncorrelated Data

## Slide 29: Outline
- Data Types
- Statics of Data
- Similarity and Distance Measures
- Data Matrix versus Dissimilarity Matrix
- Dissimilarity of Numeric Data: Minkowski Distance
- Proximity Measures for Ordinal Attributes
- Cosine Similarity
- Capturing Hidden Semantics in Similarity Measures
- Data Quality, Data Cleaning and Data Integration
- Data Transformation
- Dimensionality Reduction
- Summary

## Slide 30: Similarity, Dissimilarity, and Proximity
- Similarity measure or similarity function
- A real-valued function that quantifies the similarity between two objects
- Measure how two data objects are alike: The higher value, the more alike
- Often falls in the range [0,1]: 0: no similarity; 1: completely similar
- Dissimilarity (or distance) measure
- Numerical measure of how different two data objects are
- In some sense, the inverse of similarity: The lower, the more alike
- Minimum dissimilarity is often 0 (i.e., completely similar)
- Range [0, 1] or [0, ∞) , depending on the definition
- Proximity usually refers to either similarity or dissimilarity
Notes: Proximity = umbrella term→ Similarity: measures closeness/alikeness→ Dissimilarity: measures distance/difference

## Slide 31: Data Matrix and Dissimilarity Matrix
- Data matrix
- A data matrix of n data points with l l dimensions
- Dissimilarity (distance) matrix
- n data points, but registers only the distance d(i, j) (typically metric)
- Usually symmetric, thus a triangular matrix
- Distance functions are usually different for real, boolean, categorical, ordinal, ratio, and vector variables
Notes: We use dissimilarity matrix to compare every object with every other object

## Slide 32: Example: Data Matrix and Dissimilarity Matrix
- Dissimilarity Matrix (by Euclidean Distance)
- Data Matrix

## Slide 33: Distance on Numeric Data: Minkowski Distance
- Minkowski distance: A popular distance measure
- where i = (xi1, xi2, …, xil) and j = (xj1, xj2, …, xjl) are two l-dimensional data objects, and p is the order (the distance so defined is also called L-p norm)
- Properties
- d(i, j) > 0 if i ≠ j, and d(i, i) = 0 (Positivity)
- d(i, j) = d(j, i) (Symmetry)
- d(i, j)  d(i, k) + d(k, j) (Triangle Inequality)
- A distance that satisfies these properties is a metric
- Note: There are nonmetric dissimilarities, e.g., set differences
- i
- j
- k
Notes: Properties of a metric: Distance is never negative. Distance from an object to itself is 0. Distance from A to B is the same as B to A (symmetry). It satisfies the triangle inequality: The direct distance between two objects cannot be greater than going through a third object.

## Slide 34: Special Cases of Minkowski Distance
- p = 1: (L1 norm) Manhattan (or city block) distance
- E.g., the Hamming distance: the number of bits that are different between two binary vectors
- p = 2: (L2 norm) Euclidean distance
- p  : (Lmax norm, L norm) “supremum” distance
- The maximum difference between any component (attribute) of the vectors
- A = 1 0 1 1 0
- B = 1 1 1 0 0
Notes: Hamming distance is used with binary or discrete sequences and counts how many positions differ. It's mentioned here because, for binary vectors, calculating Manhattan distance gives us the Hamming distance. Hamming distance example: Two positions differ, so the hamming distance = 2 All three measure distance between numerical objects, but they define "distance" differently. "Manhattan considers the differences in every attribute and adds them together." When useful: When you want the total accumulated difference across attributes. It is also often less sensitive to one unusually large difference than Euclidean distance. Euclidean is the distance: If these two objects were points, how far apart would they be in a straight line? When useful: It's probably the most common intuitive distance for continuous numerical data, particularly when straight-line geometric closeness makes sense. Supremum distance — "only look at the biggest difference" When useful: When the largest individual difference matters most. The choice depends on what we mean by 'different'. Manhattan looks at the total difference, Euclidean looks at straight-line closeness, and supremum focuses on the largest individual difference. For differences Manhattan Add the differences Euclidean Straight-line distance Supremum Take the largest difference

## Slide 35: Example: Minkowski Distance at Special Cases
- Dissimilarity Matrix (by Manhattan (L1) Distance)
- Dissimilarity Matrix (by Euclidean (L2))
- Dissimilarity Matrix (by Supremum (L))
- Data Matrix

## Slide 36: Proximity Measure for Binary Attributes
- A contingency table for binary data
- Distance measure for symmetric binary variables:
- Distance measure for asymmetric binary variables:
- Object i
- Object j
- Self-study

## Slide 37: Example: Dissimilarity between Asymmetric Binary Variables
- Gender is a symmetric attribute (not counted in)
- The remaining attributes are asymmetric binary
- Let the values Y and P be 1, and the value N be 0
- Distance:
- 1
- 0
- ∑row
- 1
- 2
- 0
- 2
- 0
- 1
- 3
- 4
- ∑col
- 3
- 3
- 6
- Jack
- Mary
- 1
- 0
- ∑row
- 1
- 1
- 1
- 2
- 0
- 1
- 3
- 4
- ∑col
- 2
- 4
- 6
- Jim
- 1
- 0
- ∑row
- 1
- 1
- 1
- 2
- 0
- 2
- 2
- 4
- ∑col
- 3
- 3
- 6
- Jim
- Mary
- Jack
- Self-study

## Slide 38: Proximity Measure for Categorical Attributes
- Categorical data, also called nominal attributes
- Example: Color (red, yellow, blue, green), profession, etc.
- Method 1: Simple matching
- m: # of matches, p: total # of variables
- Method 2: Use a large number of binary attributes
- Creating a new binary attribute for each of the M nominal states
- Self-study

## Slide 39: Ordinal Variables
- An ordinal variable can be discrete or continuous
- Order is important, e.g., rank (e.g., freshman, sophomore, junior, senior)
- Can be treated like interval-scaled
- Replace an ordinal variable value by its rank:
- Map the range of each variable onto [0, 1] by replacing i-th object in the f-th variable by
- Example: freshman: 0; sophomore: 1/3; junior: 2/3; senior 1
- Then distance: d(freshman, senior) = 1, d(junior, senior) = 1/3
- Compute the dissimilarity using methods for interval-scaled variables

## Slide 40: Attributes of Mixed Type
- A dataset may contain all attribute types
- Nominal, symmetric binary, asymmetric binary, numeric, and ordinal
- One may use a weighted formula to combine their effects:
- If f is numeric: Use the normalized distance
- If f is binary or nominal: dij(f) = 0 if xif = xjf; or dij(f) = 1 otherwise
- If f is ordinal
- Compute ranks zif (where )
- Treat zif as interval-scaled
- Self-study

## Slide 41: Cosine Similarity of Two Vectors
- A document can be represented by a bag of terms or a long vector, with each attribute recording the frequency of a particular term (such as word, keyword, or phrase) in the document
- Other vector objects: Gene features in micro-arrays
- Applications: Information retrieval, biologic taxonomy, gene feature mapping, etc.
- Cosine measure: If d1 and d2 are two vectors (e.g., term-frequency vectors), then
- where  indicates vector dot product, ||d||: the length of vector d

## Slide 42: Example: Calculating Cosine Similarity
- Calculating Cosine Similarity:
- where  indicates vector dot product, ||d||: the length of vector d
- Ex: Find the similarity between documents 1 and 2.
- d1 = (5, 0, 3, 0, 2, 0, 0, 2, 0, 0) d2 = (3, 0, 2, 0, 1, 1, 0, 1, 0, 1)
- First, calculate vector dot product
- d1d2 = 5 X 3 + 0 X 0 + 3 X 2 + 0 X 0 + 2 X 1 + 0 X 1 + 0 X 1 + 2 X 1 + 0 X 0 + 0 X 1 = 25
- Then, calculate ||d1|| and ||d2||
- Calculate cosine similarity: cos(d1, d2 ) = 25/ (6.481 X 4.12) = 0.94

## Slide 43: Capturing Hidden Semantics in Similarity Measures
- The above similarity measures cannot capture hidden semantics
- Which pairs are more similar: Geometry, algebra, music, politics?
- The same bags of words may express rather different meanings
- “The cat bites a mouse” vs. “The mouse bites a cat”
- This is beyond what a vector space model can handle
- Moreover, objects can be composed of rather complex structures and connections (e.g., graphs and networks)
- New similarity measures needed to handle complex semantics

## Slide 44: Outline
- Data Types
- Statics of Data
- Similarity and Distance Measures
- Data Quality, Data Cleaning and Data Integration
- Data Quality Measures
- Data Cleaning
- Data Integration
- Data Transformation
- Dimensionality Reduction
- Summary

## Slide 45: What is Data Preprocessing? — Major Tasks
- Data cleaning
- Handle missing data, smooth noisy data, identify or remove outliers, and resolve inconsistencies
- Data integration
- Integration of multiple databases, data cubes, or files
- Data reduction
- Dimensionality reduction
- Numerosity reduction
- Data compression
- Data transformation and data discretization
- Normalization
- Concept hierarchy generation

## Slide 46: Why Preprocess the Data? — Data Quality Issues
- Measures for data quality: A multidimensional view
- Accuracy: correct or wrong, accurate or not
- Completeness: not recorded, unavailable, …
- Consistency: some modified but some not, dangling, …
- Timeliness: timely update?
- Believability: how trustable the data are correct?
- Interpretability: how easily the data can be understood?

## Slide 47: Data Cleaning
- Data in the Real World Is Dirty: Lots of potentially incorrect data, e.g., instrument faulty, human or computer error, and transmission error
- Incomplete: lacking attribute values, lacking certain attributes of interest, or containing only aggregate data
- e.g., Occupation = “ ” (missing data)
- Noisy: containing noise, errors, or outliers
- e.g., Salary = “−10” (an error)
- Inconsistent: containing discrepancies in codes or names, e.g.,
- Age = “42”, Birthday = “03/07/2010”
- Was rating “1, 2, 3”, now rating “A, B, C”
- discrepancy between duplicate records
- Intentional (e.g., disguised missing data)
- Jan. 1 as everyone’s birthday?

## Slide 48: Incomplete (Missing) Data
- Data is not always available
- E.g., many tuples have no recorded value for several attributes, such as customer income in sales data
- Missing data may be due to
- Equipment malfunction
- Inconsistent with other recorded data and thus deleted
- Data were not entered due to misunderstanding
- Certain data may not be considered important at the time of entry
- Did not register history or changes of the data
- Missing data may need to be inferred

## Slide 49: How to Handle Missing Data?
- Ignore the tuple: usually done when class label is missing (when doing classification)—not effective when the % of missing values per attribute varies considerably
- Fill in the missing value manually: tedious + infeasible?
- Fill in it automatically with
- a global constant : e.g., “unknown”, a new class?!
- the attribute mean
- the attribute mean for all samples belonging to the same class: smarter
- the most probable value: inference-based such as Bayesian formula or decision tree

## Slide 50: Noisy Data
- Noise: random error or variance in a measured variable
- Incorrect attribute values may be due to
- Faulty data collection instruments
- Data entry problems
- Data transmission problems
- Technology limitation
- Inconsistency in naming convention
- Other data problems
- Duplicate records
- Incomplete data
- Inconsistent data

## Slide 51: How to Handle Noisy Data?
- Binning
- First sort data and partition into (equal-frequency) bins
- Then one can smooth by bin means, smooth by bin median, smooth by bin boundaries, etc.
- Regression
- Smooth by fitting the data into regression functions
- Clustering
- Detect and remove outliers
- Semi-supervised: Combined computer and human inspection
- Detect suspicious values and check by human (e.g., deal with possible outliers)

## Slide 52: Data Cleaning as a Process
- Data discrepancy detection
- Use metadata (e.g., domain, range, dependency, distribution)
- Check field overloading
- Check uniqueness rule, consecutive rule (1,2,3 ) and null rule
- Use commercial tools
- Data scrubbing: use simple domain knowledge (e.g., postal code, spell-check) to detect errors and make corrections
- Data auditing: by analyzing data to discover rules and relationship to detect violators (e.g., correlation and clustering to find outliers)
- Data migration (shifting data from a place to another place) and integration
- Data migration tools: allow transformations to be specified
- ETL (Extraction/Transformation/Loading) tools: allow users to specify transformations through a graphical user interface

## Slide 53: Data Integration
- Data integration
- Combining data from multiple sources into a coherent store
- Why data integration?
- Help reduce/avoid noise
- Get a more complete picture
- Improve mining speed and quality
- Schema integration:
- e.g., A.cust-id  B.cust-#
- Integrate metadata from different sources
- Entity identification:
- Identify real world entities from multiple data sources, e.g., Bill Clinton = William Clinton

## Slide 54: Handling Noise in Data Integration
- Detecting data value conflicts
- For the same real world entity, attribute values from different sources are different
- Possible reasons: no reason, different representations, different scales, e.g., metric vs. British units
- Resolving conflict information
- Take the mean/median/mode/max/min
- Take the most recent
- Truth finding: consider the source quality
- Data cleaning + data integration

## Slide 55: Handling Redundancy in Data Integration
- Redundant data occur often when integration of multiple databases
- Object identification: The same attribute or object may have different names in different databases
- Derivable data: One attribute may be a “derived” attribute in another table, e.g., annual revenue
- What’s the problem?
- Redundant attributes may be detected by correlation analysis and covariance analysis

## Slide 56: Outline
- Data Types
- Statics of Data
- Similarity and Distance Measures
- Data Quality, Data Cleaning and Data Integration
- Data Transformation
- Normalization
- Discretization
- Data Compression
- Sampling
- Dimensionality Reduction
- Summary

## Slide 57: Data Transformation
- A function that maps the entire set of values of a given attribute to a new set of replacement values s.t. each old value can be identified with one of the new values
- Methods
- Smoothing: Remove noise from data
- Attribute/feature construction
- New attributes constructed from the given ones
- Aggregation: Summarization, data cube construction
- Normalization: Scaled to fall within a smaller, specified range
- min-max normalization
- z-score normalization
- normalization by decimal scaling
- Discretization: Concept hierarchy climbing

## Slide 58: Normalization
- Min-max normalization: to [new_minA, new_maxA]
- Ex. Let income range $12,000 to $98,000 normalized to [0.0, 1.0]
- Then $73,000 is mapped to
- Z-score normalization (μ: mean, σ: standard deviation):
- Ex. Let μ = 54,000, σ = 16,000. Then
- Normalization by decimal scaling
- Where j is the smallest integer such that Max(|ν’|) < 1
- Z-score: The distance between the raw score and the population mean in the unit of the standard deviation

## Slide 59: Discretization
- Discretization: Divide the range of a continuous attribute into intervals
- Interval labels can then be used to replace actual data values
- Reduce data size by discretization
- Discretization can be performed recursively on an attribute
- Data Discretization Methods
- Binning
- Histogram analysis
- Clustering analysis
- Decision-tree analysis
- Correlation (e.g., 2) analysis

## Slide 60: Simple Discretization: Binning
- Equal-width (distance) partitioning
- Divides the range into N intervals of equal size: uniform grid
- if A and B are the lowest and highest values of the attribute, the width of intervals will be: W = (B –A)/N.
- The most straightforward, but outliers may dominate presentation
- Skewed data is not handled well
- Equal-depth (frequency) partitioning
- Divides the range into N intervals, each containing approximately same number of samples
- Good data scaling
- Managing categorical attributes can be tricky

## Slide 61: Example: Binning Methods for Data Smoothing
- Sorted data for price (in dollars): 4, 8, 9, 15, 21, 21, 24, 25, 26, 28, 29, 34
- * Partition into equal-frequency (equal-depth) bins:
- - Bin 1: 4, 8, 9, 15
- - Bin 2: 21, 21, 24, 25
- - Bin 3: 26, 28, 29, 34
- * Smoothing by bin means:
- - Bin 1: 9, 9, 9, 9
- - Bin 2: 23, 23, 23, 23
- - Bin 3: 29, 29, 29, 29
- * Smoothing by bin boundaries:
- - Bin 1: 4, 4, 4, 15
- - Bin 2: 21, 21, 25, 25
- - Bin 3: 26, 26, 26, 34

## Slide 62: Data Compression
- String compression
- Typically lossless, but only limited manipulation is possible without expansion
- Audio/video compression
- Typically lossy compression, with progressive refinement
- Sometimes small fragments of signal can be reconstructed without reconstructing the whole
- Time sequence is not audio
- Typically short and vary slowly with time
- Data reduction and dimensionality reduction may also be considered as forms of data compression
- Original Data
- Compressed
- Data
- lossless
- Original Data
- Approximated
- lossy
- Lossy vs. lossless compression

## Slide 63: Sampling
- Sampling: obtaining a small sample s to represent the whole data set N
- Allow a mining algorithm to run in complexity that is potentially sub-linear to the size of the data
- Key principle: Choose a representative subset of the data
- Simple random sampling may have very poor performance in the presence of skew
- Develop adaptive sampling methods, e.g., stratified sampling:
- Note: Sampling may not reduce database I/Os (page at a time)

## Slide 64: Types of Sampling
- SRSWOR
- (simple random
- sample without
- replacement)
- SRSWR
- Raw Data
- Simple random sampling: equal probability of selecting any particular item
- Sampling without replacement
- Once an object is selected, it is removed from the population
- Sampling with replacement اقدر اختارها اكثر من مرة
- A selected object is not removed from the population
- Stratified sampling
- Partition (or cluster) the data set, and draw samples from each partition (proportionally, i.e., approximately the same percentage of the data)
- Stratified sampling

## Slide 65: Data Reduction
- Data reduction: تقليل عدد الصفوف
- Obtain a reduced representation of the data set
- much smaller in volume but yet produces almost the same analytical results
- Why data reduction?—A database/data warehouse may store terabytes of data
- Complex analysis may take a very long time to run on the complete data set
- Methods for data reduction (also data size reduction or numerosity reduction)
- Regression and Log-Linear Models
- Histograms, clustering, sampling
- Data cube aggregation
- Data compression

## Slide 66: Outline
- Data Types
- Statics of Data
- Similarity and Distance Measures
- Data Quality, Data Cleaning and Data Integration
- Dimensionality Reduction
- What Is Dimensionality Reduction?
- Dimensionality Reduction Methods
- Summary

## Slide 67: What Is Dimensionality Reduction?
- Curse of dimensionality تقليل عدد الاعمدة
- When dimensionality increases, data becomes increasingly sparse
- Density and distance between points, which is critical to clustering, outlier analysis, becomes less meaningful
- The possible combinations of subspaces will grow exponentially
- Dimensionality reduction
- Reducing the number of random variables under consideration, via obtaining a set of principal variables
- Advantages of dimensionality reduction
- Avoid the curse of dimensionality
- Help eliminate irrelevant features and reduce noise
- Reduce time and space required in data mining
- Allow easier visualization

## Slide 68: Dimensionality Reduction Methods
- Dimensionality reduction methodologies
- Feature selection: Find a subset of the original variables (or features, attributes)
- Feature extraction: Transform the data in the high-dimensional space to a space of fewer dimensions
- Some typical dimensionality reduction methods
- Principal Component Analysis
- Attribute Subset Selection
- Nonlinear Dimensionality Reduction

## Slide 69: Summary
- Data types and attribute types
- Nominal, binary, ordinal, numerical, discrete vs. continuous attributes
- Statistics of data
- Central tendency, dispersion, covariance and correlation, graphical displays
- Measure data similarity and correlation
- Proximity measures for nominal, binary, numerical, ordinal and mixed types
- Cosine similarity.
- Data quality measures, data cleaning, and data integration
- Data transformation: normalization, discretization, data compression and sampling
- Dimensionality reduction methodologies
