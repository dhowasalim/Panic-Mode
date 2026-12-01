# Chap04 - PatternMiningBasic

## Slide 1: Chapter 4:
- Pattern Mining: Basic Concepts and Methods

## Slide 2: Outline
- Basic Concepts
- Frequent Itemset Mining Methods
- Which Patterns Are Interesting?—Pattern Evaluation Methods

## Slide 3: What Are Patterns?
- What are patterns?
- Patterns: A set of items, subsequences, or substructures that occur frequently together (or strongly correlated) in a data set
- Patterns represent intrinsic and important properties of datasets
- Frequent structures
- Frequent item set
- Frequent sequences

## Slide 4: What Is Pattern Discovery?
- Pattern discovery: Uncovering patterns from massive data sets
- It can answer questions such as:
- What products were often purchased together?
- What are the subsequent purchases after buying an iPad?

## Slide 5: Pattern Discovery: Why Is It Important?
- Foundation for many essential data mining tasks
- Association, correlation, and causality analysis
- Mining sequential, structural (e.g., sub-graph) patterns
- Classification: Discriminative pattern-based analysis
- Cluster analysis: Pattern-based subspace clustering
- Broad applications
- Market basket analysis, cross-marketing, catalog design, sale campaign analysis, Web log analysis, biological sequence analysis
- Many types of data: spatiotemporal, multimedia, time-series, and stream data
Notes: Association: Customers who buy bread often also buy cheese. Correlation: Ice cream sales increase as temperature increases. Causality: A discount campaign causes an increase in sales. Sequential patterns: Customers often buy a phone, then a case, then earphones. Structural patterns: A social-network subgraph showing groups of closely connected users. Classification: Using purchasing patterns to classify customers as likely or unlikely to leave. Clustering: Grouping customers with similar purchasing patterns. Applications: Market basket analysis: Finding products frequently purchased together. Cross-marketing: Promoting phone cases to customers who buy phones. Catalogue design: Placing commonly purchased products near each other. Campaign analysis: Identifying which customer groups responded to a sale. Web log analysis: Discovering common paths users follow through a website. Biological sequence analysis: Finding repeated patterns in DNA. Spatiotemporal data: Discovering traffic patterns by location and time. Multimedia data: Finding recurring objects or scenes in videos. Time-series data: Detecting seasonal sales patterns. Stream data: Detecting unusual patterns in live sensor readings.

## Slide 6: Basic Concepts: Transactional Database
- Transactional Database (TDB)
- Each transaction is associated with an identifier, called a TID.
- May also have counts associated with each item sold
- Tid
- Items bought
- 1
- Beer, Nuts, Diaper
- 2
- Beer, Coffee, Diaper
- 3
- Beer, Diaper, Eggs
- 4
- Nuts, Eggs, Milk
- 5
- Nuts, Coffee, Diaper, Eggs, Milk
Notes: Transactional data records events, activities or interactions. Examples include purchases, payments, bookings, returns, and money transfers. Each record usually includes details such as the date, customer, items, quantity, and price. In a shopping example, each receipt represents one transaction, and the products listed on it are the items in that transaction

## Slide 7: Basic Concepts: k-Itemsets and Their Supports
- Itemset: A set of one or more items
- k-itemset: An itemset containing k items:
- X = {x1, …, xk}
- Ex. {Beer, Nuts, Diaper} is a 3-itemset
- Absolute support (count)
- sup{X} = occurrences of an itemset X
- Ex. sup{Beer} = 3
- Ex. sup{Diaper} = 4
- Ex. sup{Beer, Diaper} = 3
- Ex. sup{Beer, Eggs} = 1
- Tid
- Items bought
- 1
- Beer, Nuts, Diaper
- 2
- Beer, Coffee, Diaper
- 3
- Beer, Diaper, Eggs
- 4
- Nuts, Eggs, Milk
- 5
- Nuts, Coffee, Diaper, Eggs, Milk
- Relative support
- s{X} = The fraction of transactions that contains X (i.e., the probability that a transaction contains X)
- Ex. s{Beer} = 3/5 = 60%
- Ex. s{Diaper} = 4/5 = 80%
- Ex. s{Beer, Eggs} = 1/5 = 20%

## Slide 8: Basic Concepts: Frequent Itemsets (Patterns)
- An itemset (or a pattern) X is frequent if the support of X is no less than a minsup threshold σ
- Let σ = 50% (σ: minsup threshold)
- for the given 5-transaction dataset
- All the frequent 1-itemsets:
- Beer: 3/5 (60%); Nuts: 3/5 (60%);Diaper: 4/5 (80%); Eggs: 3/5 (60%)
- All the frequent 2-itemsets:
- {Beer, Diaper}: 3/5 (60%)
- All the frequent 3-itemsets?
- None
- Tid
- Items bought
- 1
- Beer, Nuts, Diaper
- 2
- Beer, Coffee, Diaper
- 3
- Beer, Diaper, Eggs
- 4
- Nuts, Eggs, Milk
- 5
- Nuts, Coffee, Diaper, Eggs, Milk
- Why do these itemsets (shown on the left) form the complete set of frequent k-itemsets (patterns) for any k?
- Observation: We may need an efficient method to mine a complete set of frequent patterns
Notes: An item or itemset must appear in at least 50% of the transactions to be frequent. With five transactions, that means at least three transactions because: 50%×5=2.5→3

## Slide 9: From Frequent Itemsets to Association Rules
- Compared with itemsets, association rules can be more telling
- Ex. Diaper  Beer
- Buying diapers may likely lead to buying beers
- Note: X  Y: the union of two itemsets
- The set contains both X and Y
- Containing diaper
- Containing both
- Containing beer
- Beer
- Diaper
- {Beer}  {Diaper}
- {Beer}  {Diaper} = {Beer, Diaper}
Notes: An association rule says: When X occurs, Y also tends to occur. An itemset only shows which items frequently occur together, while an association rule suggests a directional relationship between them. For example: Frequent itemset: {Diaper, Beer} appears in 60% of transactions. Association rule: Diaper → Beer means customers who buy diapers also tend to buy beer. The rule is more informative because it identifies: the condition: buying diapers; the result: also buying beer; the strength of this relationship, using measures such as confidence and lift. However, the arrow shows an association, not causation. It does not mean buying diapers causes someone to buy beer.

## Slide 10: Association Rules
- Tid
- Items bought
- 1
- Beer, Nuts, Diaper
- 2
- Beer, Coffee, Diaper
- 3
- Beer, Diaper, Eggs
- 4
- Nuts, Eggs, Milk
- 5
- Nuts, Coffee, Diaper, Eggs, Milk
- How do we compute the strength of an association rule X Y (Both X and Y are itemsets)?
- We first compute the following two metrics, s and c.
- Support
- Ex. s{Diaper, Beer} = 3/5 = 0.6 (i.e., 60%)
- Confidence of
- The conditional probability that a transaction containing X also contains Y:
- c = sup(X, Y) / sup(X)
- Ex. c = sup{Diaper, Beer}/sup{Diaper} = ¾ = 0.75
- of X  Y
- X  Y
- 
- In pattern analysis, we are often interested in those rules that dominate the database, and these two metrics ensure the popularity and correlation of X and Y.
Notes: The main measures are: Support: how frequently and occur together. Confidence: among transactions containing , how many also contain . Lift: whether and occur together more often than expected by chance. we usually want association rules that are both common and strong across the dataset: Support measures popularity: How often do and appear together in all transactions? Confidence measures rule reliability: When appears, how often does also appear? For the rule: Support = : diapers and beer occur together in 60% of all transactions. Confidence = : among transactions containing diapers, 75% also contain beer. Therefore, the rule is relatively common and reliable. Lift is better for determining whether and are genuinely associated (correlated) beyond their general popularity. Confidence: How reliable is as a prediction? Lift: Is the relationship meaningful, or is simply common anyway? The main measures are: Support: how frequently 𝑋and 𝑌occur together. Confidence: among transactions containing 𝑋, how many also contain 𝑌. Lift: whether 𝑋and 𝑌occur together more often than expected by chance. we usually want association rules that are both common and strong across the dataset: Support measures popularity: How often do 𝑋and 𝑌appear together in all transactions? Confidence measures rule reliability: When 𝑋appears, how often does 𝑌also appear? For the rule: "Diaper"→"Beer" Support = 3/5=60%: diapers and beer occur together in 60% of all transactions. Confidence = 3/4=75%: among transactions containing diapers, 75% also contain beer. Therefore, the rule is relatively common and reliable. Lift is better for determining whether 𝑋and 𝑌are genuinely associated (correlated) beyond their general popularity. Confidence: How reliable is 𝑋→𝑌as a prediction? Lift: Is the relationship meaningful, or is 𝑌simply common anyway?

## Slide 11: Mining Frequent Itemsets and Association Rules
- Association rule mining
- Given two thresholds: minsup, minconf
- Find all of the rules, X  Y (s, c)such that s ≥ minsup and c ≥ minconf
- Tid
- Items bought
- 1
- Beer, Nuts, Diaper
- 2
- Beer, Coffee, Diaper
- 3
- Beer, Diaper, Eggs
- 4
- Nuts, Eggs, Milk
- 5
- Nuts, Coffee, Diaper, Eggs, Milk
- Let minsup = 50%
- Freq. 1-itemsets: Beer: 3, Nuts: 3, Diaper: 4, Eggs: 3
- Freq. 2-itemsets: {Beer, Diaper}: 3
- Let minconf = 50%
- Beer  Diaper (60%, 100%)
- Diaper  Beer (60%, 75%)
- Observations:
- Mining association rules and mining frequent patterns are very close problems
- Scalable methods are needed for mining large datasets
- (Q: Are these all the rules satisfying the two conditions?)
Notes: The two problems are closely related because association rules are generated from frequent itemsets: Find itemsets that meet the minimum support. Split each frequent itemset into . Keep rules that meet the minimum confidence. So frequent-itemset mining is the first step of association-rule mining. The two problems are closely related because association rules are generated from frequent itemsets: Find itemsets that meet the minimum support. Split each frequent itemset into 𝑋→𝑌. Keep rules that meet the minimum confidence. So frequent-itemset mining is the first step of association-rule mining.

## Slide 12: Challenge: There Are Too Many Frequent Patterns!
- A long pattern contains a combinatorial number of sub-patterns
- How many frequent itemsets does the following TDB1 contain (minsup = 1)?
- TDB1: T1: {a1, …, a50}; T2: {a1, …, a100}
- Let’s have a try
- 1-itemsets: {a1}: 2, {a2}: 2, …, {a50}: 2, {a51}: 1, …, {a100}: 1,
- 2-itemsets: {a1, a2}: 2, …, {a1, a50}: 2, {a1, a51}: 1 …, …, {a99, a100}: 1,
- …, …, …, …
- 99-itemsets: {a1, a2, …, a99}: 1, …, {a2, a3, …, a100}: 1
- 100-itemset: {a1, a2, …, a100}: 1
- The total number of frequent itemsets:
- A too huge set for any one to compute or store!

## Slide 13: Expressing Patterns in Compressed Form: Closed Patterns
- How to handle such a challenge?
- Solution 1: Closed patterns: A pattern (itemset) X is closed if X is frequent, and there exists no super-pattern Y כ X, with the same support as X
- Let Transaction DB TDB1: T1: {a1, …, a50}; T2: {a1, …, a100}
- Suppose minsup = 1. How many closed patterns does TDB1 contain?
- Two: P1: “{a1, …, a50}: 2”; P2: “{a1, …, a100}: 1”
- Closed pattern is a lossless compression of frequent patterns
- Reduces the # of patterns but does not lose the support information!
- You will still be able to say: “{a2, …, a40}: 2”, “{a5, a51}: 1”
Notes: The symbol between and is , pronounced “is a superset of” or “contains.”, means contains every item in , plus at least one additional item. A closed pattern is a frequent itemset to which we cannot add another item without reducing its support. Keep the largest itemset among patterns that appear in exactly the same transactions. For example, if {Bread} and {Bread, Milk} both appear in the same three transactions: {Bread} is not closed, because adding Milk does not reduce its support. {Bread, Milk} is closed if no larger itemset has the same support. This removes smaller, redundant patterns while preserving their support information. The symbol between 𝑌and 𝑋is ⊃, pronounced “is a superset of” or “contains.”, means 𝑌contains every item in 𝑋, plus at least one additional item. A closed pattern is a frequent itemset to which we cannot add another item without reducing its support. Keep the largest itemset among patterns that appear in exactly the same transactions. For example, if {Bread} and {Bread, Milk} both appear in the same three transactions: {Bread} is not closed, because adding Milk does not reduce its support. {Bread, Milk} is closed if no larger itemset has the same support. This removes smaller, redundant patterns while preserving their support information.

## Slide 14: Expressing Patterns in Compressed Form: Max-Patterns
- Solution 2: Max-patterns: A pattern X is a max-pattern if X is frequent and there exists no frequent super-pattern Y כ X
- Difference from close-patterns?
- We do not retain the exact support of the sub-patterns of a max-pattern
- Let Transaction DB TDB1: T1: {a1, …, a50}; T2: {a1, …, a100}
- Suppose minsup = 1. How many max-patterns does TDB1 contain?
- One: P: “{a1, …, a100}: 1”
- Max-pattern is a lossy compression!
- We only know {a1, …, a40} is frequent
- But we do not know the real support of {a1, …, a40}, …, any more!
- Thus in many applications, mining closed-patterns is more desirable than mining max-patterns

## Slide 15: Example:
- Given TDB find frequent, closed, and max patterns.
- 1-Itemsets
- {A} = 3 → not closed (subset of {A, C}, {A, D}) → not maximal
- {B} = 4 → not closed (subset of {B, D}) → not maximal
- {C} = 4 → not closed (subset of {C, D}) → not maximal
- {D} = 5 → closed (no superset has same count) → not maximal
- TID
- List of Items
- 1
- A, C, D
- 2
- B, C, D
- 3
- A, B, C, D
- 4
- B, D
- 5
- A, B, C, D
- minsup = 3
Notes: Source: Data mining techniques unit III | PPTX The general rule is: support(X)=max{support(Y):Y is closed and X⊆Y}

## Slide 16: Example:
- Given TDB find frequent, closed, and max patterns.
- 2-Itemsets
- {A, B} = 2 → not frequent (support < 3) → ignore
- {A, C} = 3 → not closed (subset of {A, C, D}) → not maximal
- {A, D} = 3 → not closed (subset of {A, C, D}) → not maximal
- {B, C} = 3 → not closed (subset of {B, C, D}) → not maximal
- {B, D} = 4 → closed (no superset with same support) → not maximal
- {C, D} = 4 → closed (no superset with same support) → not maximal
- TID
- List of Items
- 1
- A, C, D
- 2
- B, C, D
- 3
- A, B, C, D
- 4
- B, D
- 5
- A, B, C, D
- minsup = 3

## Slide 17: Example:
- Given TDB find frequent, closed, and max patterns.
- 3-Itemsets
- {A, B, C} = 2 → not frequent → ignore
- {A, B, D} = 2 → not frequent → ignore
- {A, C, D} = 3 → closed → maximal frequent
- {B, C, D} = 3 → closed → maximal frequent
- 4-Itemsets
- {A, B, C, D} = 2 → not frequent → ignore
- TID
- List of Items
- 1
- A, C, D
- 2
- B, C, D
- 3
- A, B, C, D
- 4
- B, D
- 5
- A, B, C, D
- minsup = 3

## Slide 18: Example:
- Given TDB find frequent, closed, and max patterns.
- Frequent Itemsets (11):
- {A}, {B}, {C}, {D},
- {A, C}, {A, D}, {B, C}, {B, D}, {C, D},
- {A, C, D}, {B, C, D}
- Closed frequent itemsets (5):
- {D}, {B, D}, {C, D}, {A, C, D}, {B, C, D}
- Maximal frequent itemsets (2):
- {A, C, D}, {B, C, D}
- TID
- List of Items
- 1
- A, C, D
- 2
- B, C, D
- 3
- A, B, C, D
- 4
- B, D
- 5
- A, B, C, D
- minsup = 3

## Slide 19: Outline
- Basic Concepts
- Frequent Itemset Mining Methods
- The Apriori Algorithm
- Frequent Pattern-Growth Approach
- Which Patterns Are Interesting?—Pattern Evaluation Methods

## Slide 20: Efficient Pattern Mining Methods
- The Downward Closure Property of Frequent Patterns
- The Apriori Algorithm
- Extensions or Improvements of Apriori
- Mining Frequent Patterns by Exploring Vertical Data Format
- FPGrowth: A Frequent Pattern-Growth Approach
- Mining Closed Patterns
Notes: The main methods for efficiently finding frequent patterns: Downward closure property: If an itemset is frequent, all its subsets must also be frequent. Conversely, if an itemset is not frequent, none of its supersets can be frequent. Apriori algorithm: Uses the downward closure property to remove unlikely candidates and reduce the search. Apriori improvements: Techniques that make Apriori faster or require fewer database scans. Vertical data format: Stores each item with the transaction IDs containing it; support is found by intersecting these ID lists. FP-Growth: Builds a compressed tree and mines patterns without generating many candidate itemsets. Mining closed patterns: Returns a smaller, non-redundant set of patterns while preserving support information.

## Slide 21: The Downward Closure Property of Frequent Patterns
- Observation: From TDB1: T1: {a1, …, a50}; T2: {a1, …, a100}
- We get a frequent itemset: {a1, …, a50}
- Also, its subsets are all frequent: {a1}, {a2}, …, {a50}, {a1, a2}, …, {a1, …, a49}, …
- There are some hidden relationships among frequent patterns!
- The downward closure (also called “Apriori”) property of frequent patterns
- If {beer, diaper, nuts} is frequent, so is {beer, diaper}
- Every transaction containing {beer, diaper, nuts} also contains {beer, diaper}
- Apriori: Any subset of a frequent itemset must be frequent
- Efficient mining methodology
- If any subset of an itemset S is infrequent, then there is no chance for S to be frequent—why do we even have to consider S!?
- A sharp knife for pruning!
Notes: Frequent patterns are not independent from one another. Their frequency follows predictable relationships. For example, if: {beer, diaper, nuts} is frequent, then all its subsets must also be frequent: {beer, diaper, nuts}, {beer, diaper}, {beer, nuts}, {diaper, nuts}, {beer}, … Similarly, if {Beer, Diaper} is not frequent, then any larger itemset containing it—such as {Beer, Diaper, Nuts}—cannot be frequent. These relationships allow algorithms such as Apriori to avoid testing many unnecessary itemsets.

## Slide 22: Apriori Pruning and Scalable Mining Methods
- Apriori pruning principle: If there is any itemset which is infrequent, its superset should not even be generated!
- Scalable mining Methods: Three major approaches
- Level-wise, join-based approach: Apriori
- Vertical data format approach: Eclat
- Frequent pattern projection and growth: FPgrowth
Notes: Apriori pruning principle: If there is any itemset which is infrequent, its superset should not even be generated! (Agrawal & Srikant @VLDB’94, Mannila, et al. @ KDD’ 94) Level-wise, join-based approach: Apriori (Agrawal & Srikant@VLDB’94) Vertical data format approach: Eclat (Zaki, Parthasarathy, Ogihara, Li @KDD’97) Frequent pattern projection and growth: FPgrowth (Han, Pei, Yin @SIGMOD’00)

## Slide 23: Apriori: A Candidate Generation & Test Approach
- Outline of Apriori (level-wise, candidate generation and test)
- Scan DB once to get frequent 1-itemset
- Repeat
- Generate length-(k+1) candidate itemsets from length-k frequent itemsets
- Test the candidates against DB to find frequent (k+1)-itemsets
- Set k := k +1
- Until no frequent or candidate set can be generated
- Return all the frequent itemsets derived

## Slide 24: The Apriori Algorithm (Pseudo-Code)
- Ck: Candidate itemset of size k
- Fk : Frequent itemset of size k
- K := 1;
- Fk := {frequent items}; // frequent 1-itemset
- While (Fk != ) do { // when Fk is non-empty
- Ck+1 := candidates generated from Fk; // candidate generation
- Derive Fk+1 by counting candidates in Ck+1 with respect to TDB at minsup;
- k := k + 1
- }
- return k Fk // return Fk generated at each level

## Slide 25: The Apriori Algorithm—An Example
- Database TDB
- 1st scan
- C1
- F1
- F2
- C2
- C2
- 2nd scan
- C3
- F3
- 3rd scan
- Tid
- Items
- 10
- A, C, D
- 20
- B, C, E
- 30
- A, B, C, E
- 40
- B, E
- Itemset
- sup
- {A}
- 2
- {B}
- 3
- {C}
- 3
- {D}
- 1
- {E}
- 3
- Itemset
- sup
- {A}
- 2
- {B}
- 3
- {C}
- 3
- {E}
- 3
- Itemset
- {A, B}
- {A, C}
- {A, E}
- {B, C}
- {B, E}
- {C, E}
- Itemset
- sup
- {A, B}
- 1
- {A, C}
- 2
- {A, E}
- 1
- {B, C}
- 2
- {B, E}
- 3
- {C, E}
- 2
- Itemset
- sup
- {A, C}
- 2
- {B, C}
- 2
- {B, E}
- 3
- {C, E}
- 2
- Itemset
- {B, C, E}
- Itemset
- sup
- {B, C, E}
- 2
- minsup = 2

## Slide 26: Apriori: Implementation Tricks
- abc
- abd
- acd
- ace
- bcd
- abcd
- acde
- self-join
- self-join
- pruned
- How to generate candidates?
- Step 1: self-joining Fk
- Step 2: pruning
- Example of candidate-generation
- F3 = {abc, abd, acd, ace, bcd}
- Self-joining: F3*F3
- abcd from abc and abd
- acde from acd and ace
- Pruning:
- acde is removed because ade is not in F3
- C4 = {abcd}

## Slide 27: Candidate Generation (Pseudo-Code)
- Suppose the items in Fk-1 are listed in an order
- // Step 1: Joining
- for each p in Fk-1
- for each q in Fk-1
- if p.item1= q.item1, …, p.itemk-2 = q.itemk-2, p.itemk-1 < q.itemk-1 {
- c = join(p, q)
- // Step 2: pruning
- if has_infrequent_subset(c, Fk-1)
- continue // prune
- else add c to Ck
- }
- abc
- abd
- acd
- ace
- bcd
- abcd
- acde
- self-join
- self-join

## Slide 28: Candidate Generation (Pseudo-Code)
- Suppose the items in Fk-1 are listed in an order
- // Step 1: Joining
- for each p in Fk-1
- for each q in Fk-1
- if p.item1= q.item1, …, p.itemk-2 = q.itemk-2, p.itemk-1 < q.itemk-1 {
- c = join(p, q)
- // Step 2: pruning
- if has_infrequent_subset(c, Fk-1)
- continue // prune
- else add c to Ck
- }
- Ordering gives every itemset one consistent representation
- Ex: {abc, cab, bca} -> the same set, but will be treated differently
- The condition prevents generating the same candidate twice:
- join(abc, abd) is allowed because .
- join(abd, abc) is rejected because is false.
Notes: Ordering gives every itemset one consistent representation. For example: are the same set, but without ordering the algorithm could treat them as different. Ordering gives every itemset one consistent representation. For example: {𝑎ⓜ,𝑏ⓜ,𝑐}, {𝑐ⓜ,𝑎ⓜ,𝑏}, {𝑏ⓜ,𝑐ⓜ,𝑎} are the same set, but without ordering the algorithm could treat them as different.

## Slide 29: Why Mining Frequent Patterns by Pattern Growth?
- Apriori: A breadth-first search mining algorithm
- First find the complete set of frequent k-itemsets
- Then derive frequent (k+1)-itemset candidates
- Scan DB again to find true frequent (k+1)-itemsets
- Motivation for a different mining methodology
- Can we develop a depth-first search mining algorithm?
- For a frequent itemset ρ, can subsequent search be confined to only those transactions containing ρ?
- Such thinking leads to a frequent pattern growth approach: FPGrowth
- FPGrowth (J. Han, J. Pei, Y. Yin, “Mining Frequent Patterns without Candidate Generation,” SIGMOD 2000)
Notes: Can we design a method that mines the complete set of frequent item set without costly candidate generation process? An interesting method in this attempt is called frequent pattern growth, or simply FP-growth, which adopts a divide-and-conquer strategy as follows. First, it compresses the database representing frequent items into a frequent pattern tree, or FP-tree, which retains the itemset association information. It then divides the compressed database into a set of conditional databases (a special kind of projected database), each associated with one itemset found so far, or “pattern fragment,” and mines each database separately. For each “pattern fragment,” only its associated data sets need to be examined. Therefore this approach may substantially reduce the size of the data sets to be searched, along with the “growth” of patterns being examined.

## Slide 30: Example:From Transactional DB to Ordered Frequent Itemlist
- Scan DB once, find single item frequent pattern:
- Sort frequent items in frequency descending order, f-list
- Scan DB again, use the ordered frequent itemlist for each transaction to construct an FP-tree
- F-list = f-c-a-b-m-p
- TID
- Items in the Transaction
- 100
- {f, a, c, d, g, i, m, p}
- 200
- {a, b, c, f, l, m, o}
- 300
- {b, f, h, j, o, w}
- 400
- {b, c, k, s, p}
- 500
- {a, f, c, e, l, p, m, n}
- f:4, a:3, c:4, b:3, m:3, p:3
- Let min_support = 3
- Example: A Sample Transactional Database
- TID
- Items in the Transaction
- Ordered, frequent itemlist
- 100
- {f, a, c, d, g, i, m, p}
- f, c, a, m, p
- 200
- {a, b, c, f, l, m, o}
- f, c, a, b, m
- 300
- {b, f, h, j, o, w}
- f, b
- 400
- {b, c, k, s, p}
- c, b, p
- 500
- {a, f, c, e, l, p, m, n}
- f, c, a, m, p

## Slide 31: Example:Construct FP-tree from Transaction DB
- TID
- Ordered, frequent itemlist
- 100
- f, c, a, m, p
- 200
- f, c, a, b, m
- 300
- f, b
- 400
- c, b, p
- 500
- f, c, a, m, p
- {}
- f:1
- c:1
- a:1
- m:1
- p:1
- {}
- “f, c, a, m, p”
- “f, c, a, b, m”
- “f, b”
- FP-Tree Construction:
- For each transaction, insert the ordered frequent itemlist into an FP-tree, with shared sub-branches merged, counts accumulated
- {}
- f:3
- b:1
- c:2
- a:2
- b:1
- m:1
- p:1
- m:1
- {}
- f:2
- c:2
- a:2
- b:1
- m:1
- p:1
- m:1

## Slide 32: Example:Construct FP-tree from Transaction DB
- TID
- Ordered, frequent itemlist
- 100
- f, c, a, m, p
- 200
- f, c, a, b, m
- 300
- f, b
- 400
- c, b, p
- 500
- f, c, a, m, p
- “c, b, p”
- {}
- f:4
- c:1
- b:1
- p:1
- b:1
- c:3
- a:3
- b:1
- m:2
- p:2
- m:1
- “f, c, a, m, p”
- FP-Tree Construction:
- For each transaction, insert the ordered frequent itemlist into an FP-tree, with shared sub-branches merged, counts accumulated
- {}
- f:3
- c:1
- b:1
- p:1
- b:1
- c:2
- a:2
- b:1
- m:1
- p:1
- m:1
- {}
- f:3
- b:1
- c:2
- a:2
- b:1
- m:1
- p:1
- m:1

## Slide 33: Example:Construct FP-tree from Transaction DB
- Item
- Frequency
- Header
- f
- 4
- c
- 4
- a
- 3
- b
- 3
- m
- 3
- p
- 3
- TID
- Ordered, frequent itemlist
- 100
- f, c, a, m, p
- 200
- f, c, a, b, m
- 300
- f, b
- 400
- c, b, p
- 500
- f, c, a, m, p
- Header Table
- {}
- f:4
- c:1
- b:1
- p:1
- b:1
- c:3
- a:3
- b:1
- m:2
- p:2
- m:1
- After inserting all the frequent itemlists
Notes: An FP-tree registers compressed frequent pattern information. To facilitate tree traversal, an item header table is built so that each item points to its occurrences in the tree via a chain of node-links. The table contains the item ID, support count and node link

## Slide 34: Mining FP-Tree: Divide and Conquer Based on Patterns and Data
- Pattern mining can be partitioned according to current patterns
- Patterns containing p: p’s conditional database: fcam:2, cb:1
- p’s conditional database (i.e., the database under the condition that p exists):
- transformed prefix paths of item p
- Patterns having m but no p: m’s conditional database: fca:2, fcab:1
- …… ……
- Item
- Frequency
- Header
- f
- 4
- c
- 4
- a
- 3
- b
- 3
- m
- 3
- p
- 3
- {}
- f:4
- c:1
- b:1
- p:1
- b:1
- c:3
- a:3
- b:1
- m:2
- p:2
- m:1
- Item Conditional database
- c f:3
- a fc:3
- b fca:1, f:1, c:1
- m fca:2, fcab:1
- p fcam:2, cb:1
- Conditional database of each pattern
- min_support = 3

## Slide 35: From conditional pattern bases to conditional FP-trees
- For each conditional database
- From each item, generate the Conditional Frequent Pattern Tree
- This is done by:
- Taking the set of elements which is common to all the paths in the Conditional Pattern Base
- Then, calculating its support count by summing the support counts of all the paths in the Conditional Pattern Base
- Items
- cond. data base
- conditional FP-trees
- p:3
- fcam:2, cb:1
- c:3
- m:3
- fca:2, fcab:1
- fca:3
- b:3
- fca:1, f:1, c:1
- ɸ
- a:3
- fc:3
- fc:3
- c:4
- f:3
- f:3
- f:4
- ɸ
- ɸ
- min_support = 3
Notes: For each item, the Conditional Frequent Pattern Tree is built. This is done by taking the set of elements which is common to all the paths in the Conditional Pattern Base of that item and calculating its support count by summing the support counts of all the paths in the Conditional Pattern Base.

## Slide 36: Mine Each Conditional Database Recursively
- {}
- f:3
- c:3
- a:3
- {}
- f:3
- c:3
- am’s FP-tree
- m’s FP-tree
- {}
- f:3
- cm’s FP-tree
- f:3
- {}
- cam’s
- FP-tree
- m: 3
- fm: 3, cm: 3, am: 3
- fcm: 3, fam:3, cam: 3
- fcam: 3
- Actually, for single branch FP-tree, all the frequent patterns can be generated in one shot
- Then, mining m’s FP-tree: fca:3
- Items
- cond. data base
- conditional FP-trees
- p:3
- fcam:2, cb:1
- c:3
- m:3
- fca:2, fcab:1
- fca:3
- b:3
- fca:1, f:1, c:1
- ɸ
- a:3
- fc:3
- fc:3
- c:4
- f:3
- f:3
- f:4
- ɸ
- ɸ
- min_support = 3
Notes: Start with the suffix m. Add an item from its conditional FP-tree to create a larger pattern. Then treat that larger pattern as the new suffix and mine its conditional tree again. Continue until there are no more items to add. FP-Growth uses depth-first recursive mining. However, when a conditional FP-tree contains only one branch, recursion is unnecessary—we can directly generate all combinations of the items on that branch. Therefore, the order shown in the table is not the depth-first traversal order; it is just a summary of the patterns found.

## Slide 37: Mine Each Conditional Database Recursively Cont.
- min_support = 3
- Items
- cond. pattern base
- conditional FP-trees
- Frequent Pattern Generated
- p:3
- fcam:2, cb:1
- c:3
- <c,p :3>
- m:3
- fca:2, fcab:1
- fca:3
- <f,m:3><c,m:3><a,m:3><f,c,m:3><f,a,m:3><c,a,m:3>,<f,c,a,m:3>
- b:3
- fca:1, f:1, c:1
- ɸ
- -
- a:3
- fc:3
- fc:3
- <f,a:3><c,a:3><f,c,a:3>
- c:4
- f:3
- f:3
- <f,c:3>
- f:4
- ɸ
- ɸ
- Item
- Frequency
- Header
- f
- 4
- c
- 4
- a
- 3
- b
- 3
- m
- 3
- p
- 3
- {}
- f:4
- c:1
- b:1
- p:1
- b:1
- c:3
- a:3
- b:1
- m:2
- p:2
- m:1

## Slide 38: A Special Case: Single Prefix Path in FP-tree
- Suppose a (conditional) FP-tree T has a shared single prefix-path P
- Mining can be decomposed into two parts
- Reduction of the single prefix path into one node
- Concatenation of the mining results of the two parts
- 
- a2:n2
- a3:n3
- a1:n1
- {}
- b1:m1
- c1:k1
- c2:k2
- c3:k3
- b1:m1
- c1:k1
- c2:k2
- c3:k3
- r1
- +
- a2:n2
- a3:n3
- a1:n1
- {}
- r1
- =
Notes: Instead of repeatedly processing that same prefix, FPGrowth conceptually separates the tree into two parts. Part 1 (the single prefix path): Because it is a single path, we already know how to mine it efficiently: generate combinations of these items: a1 a2 a3 a1a2 a1a3 a2a3 a1a2a3 Their supports depend on the node counts; for a combination, the support is the minimum count of the nodes included in that pattern. Part 2 (the branching remainder): FP-Growth can recursively mine this smaller branching tree without repeatedly carrying the entire prefix around. The slide replaces the prefix with a conceptual node r1, which basically means: the shared prefix a1 → a2 → a3 was here. Suppose mining the branching part discovers a frequent pattern: {c1, c2} Because the a prefix occurs before this branch, we can combine appropriate frequent patterns from the prefix with it, producing patterns such as: {a1, c1, c2}, {a2, c1, c2}, {a1, a2, c1, c2}

## Slide 39: FPGrowth: Mining Frequent Patterns by Pattern Growth
- Essence of frequent pattern growth (FPGrowth) methodology
- Find frequent single items and partition the database based on each such single item pattern
- Recursively grow frequent patterns by doing the above for each partitioned database (also called the pattern’s conditional database)
- To facilitate efficient processing, an efficient data structure, FP-tree, can be constructed
- Mining becomes
- Recursively construct and mine (conditional) FP-trees
- Until the resulting FP-tree is empty, or until it contains only one path—single path will generate all the combinations of its sub-paths, each of which is a frequent pattern

## Slide 40: Scaling FP-growth by Item-Based Data Projection
- Assume only f’s are frequent & the frequent item ordering is: f1-f2-f3-f4
- What if FP-tree cannot fit in memory?—Do not construct FP-tree
- “Project” the database based on frequent single items
- Construct & mine FP-tree for each projected DB
- Parallel projection vs. partition projection
- Parallel projection: Project the DB on each frequent item
- Space costly, all partitions can be processed in parallel
- Partition projection: Partition the DB in order
- Passing the unprocessed parts to subsequent partitions
- f2 f3 f4 g h
- f3 f4 i j
- f2 f4 k
- f1 f3 h
- …
- Trans. DB
- Parallel projection
- f2 f3
- f3
- f2
- …
- f4-proj. DB
- f3-proj. DB
- f4-proj. DB
- f2
- f1
- …
- Partition projection
- f2 f3
- f3
- f2
- …
- f1
- …
- f3-proj. DB
- f2 will be projected to f3-proj. DB only when processing f4-proj. DB
Notes: Projecting the database on item means creating a smaller database containing only the information needed to find frequent patterns involving if a transaction is: and only are frequent, then for we care about the frequent items appearing before : So f4-proj. DB gets: f2 f3 Parallel: make all the copies/projected DBs upfront → more storage.Partition: keep passing the needed information forward and remove it from the current partition → less storage. For the partition projection: The first row represents the original frequent part: f2​, f3​, f4​ We are currently in the -projected DB, so is implicit. The stored prefix is: f2​, f3​ When we finish processing , we need to pass this information to the next relevant suffix, which is . Therefore: The -projected DB already exists and contains previously projected data (e.g., ). While processing the -projected DB, the unprocessed from is added to the existing -projected DB. Projecting the database on item 𝑓_𝑖 means creating a smaller database containing only the information needed to find frequent patterns involving 𝑓_𝑖 if a transaction is: 𝑓_2," " 𝑓_3," " 𝑓_4," " 𝑔," " ℎ and only 𝑓_1,𝑓_2,𝑓_3,𝑓_4are frequent, then for 𝑓_4we care about the frequent items appearing before 𝑓_4: 𝑓_2," " 𝑓_3 So f4-proj. DB gets: f2 f3 Parallel: make all the copies/projected DBs upfront → more storage.Partition: keep passing the needed information forward and remove it from the current partition → less storage. For the partition projection: The first row represents the original frequent part: f2​, f3​, f4​ We are currently in the 𝑓_4-projected DB, so 𝑓_4is implicit. The stored prefix is: f2​, f3​ When we finish processing 𝑓_4, we need to pass this information to the next relevant suffix, which is 𝑓_3. Therefore: 𝑓_2 𝑓_3 𝑓_4→"process " 𝑓_4," then pass " 𝑓_2 " to the " 𝑓_3 "−DB" The 𝑓_3-projected DB already exists and contains previously projected data (e.g., 𝑓_1). While processing the 𝑓_4-projected DB, the unprocessed 𝑓_2from 𝑓_2 𝑓_3is added to the existing 𝑓_3-projected DB.

## Slide 41: Pattern Mining: Basic Concepts and Methods
- Basic Concepts
- Frequent Itemset Mining Methods
- Which Patterns Are Interesting?—Pattern Evaluation Methods

## Slide 42: How to Judge if a Rule/Pattern Is Interesting?
- Pattern-mining will generate a large set of patterns/rules
- Not all the generated patterns/rules are interesting
- Interestingness measures: Objective vs. subjective
- Objective interestingness measures
- Support, confidence, correlation, …
- Subjective interestingness measures:
- Different users may judge interestingness differently
- Let a user specify
- Query-based: Relevant to a user’s particular request
- Judge against one’s knowledge-base
- unexpected, freshness, timeliness
Notes: Query-based: “Is this pattern relevant to what I asked for?”Example: “Show me patterns involving laptops.” The system returns {Laptop} → {Mouse} Knowledge-based: “Does this pattern tell me something new, unexpected, or currently useful?” A pattern can be interesting if it is: Unexpected — contradicts or differs from what we expected. Fresh — gives us something we did not already know. Timely — is particularly relevant now. For example: {Buying a printer} → {Buying printer paper} may have high support and confidence, but the user probably already expects this → not very interesting. But: {Buying diapers} → {Buying a particular snack} could be unexpected to the user → potentially interesting, even if its support is lower.

## Slide 43: Limitation of the Support-Confidence Framework
- Are s and c interesting in association rules: “A  B” [s, c]?
- Example: Suppose one school may have the following statistics on # of students who may play basketball and/or eat cereal:
- Association rule mining may generate the following:
- play-basketball  eat-cereal [40%, 66.7%] (meets min_s & min_ c)
- But this strong association rule is misleading: The overall % of students eating cereal is 75% > 66.7%, a more telling rule:
- ¬ play-basketball  eat-cereal [35%, 87.5%] (meets min_s & min_ c)
- play-basketball
- not play-basketball
- sum (row)
- eat-cereal
- 400
- 350
- 750
- not eat-cereal
- 200
- 50
- 250
- sum(col.)
- 600
- 400
- 1000
- 2-way contingency table
- Be careful!
- min_support = 30
- min_confidence = 60
Notes: Both rules can appear interesting because they have relatively high support and confidence, but support and confidence alone can give a misleading picture of the actual association. Limitation of Support–Confidence High support and confidence do not always indicate a strong positive association. Example: play-basketball -> eat-cereal has 66.7% confidence, which seems high. However, 75% of all students eat cereal, so basketball players are actually less likely to eat cereal than students overall. The high confidence occurs partly because eating cereal is already very common. Therefore, confidence should be compared with the overall frequency of the consequent (B). Measures such as lift help determine whether A actually increases or decreases the likelihood of B.

## Slide 44: Interestingness Measure: Lift
- Measure of dependent/correlated events: lift
- B
- ¬B
- ∑row
- C
- 400
- 350
- 750
- ¬C
- 200
- 50
- 250
- ∑col.
- 600
- 400
- 1000
- Lift is more telling than s & c
- Lift(B, C) may tell how B and C are correlated
- Lift(B, C) = 1: B and C are independent
- > 1: positively correlated
- < 1: negatively correlated
- For our example,
- Thus, B and C are negatively associated since lift(B, C) < 1;
- ¬B and C are positively associated since lift(¬B, C) > 1
Notes: Support and confidence suggested both rules were strong enough to pass our thresholds. But lift reveals that \(B\) and \(C\) are negatively associated, while \(\neg B\) and \(C\) are positively associated. Lift is an association/dependence measure

## Slide 45: Interestingness Measure: χ2
- Another measure to test correlated events: χ2
- B
- ¬B
- ∑row
- C
- 400 (450)
- 350 (300)
- 750
- ¬C
- 200 (150)
- 50 (100)
- 250
- ∑col
- 600
- 400
- 1000
- For the table on the right,
- Lookup χ2 distribution table → B, C are correlated
- χ2-test shows B and C are associated. Since the observed co-occurrence (400) is lower than expected (450), their association is negative
- Thus, χ2 is also more telling than the support-confidence framework
- Expected value
- Observed value
Notes: The χ² test tells us there is an association. To determine the direction, we look at observed vs. expected values (e.g. \(400 < 450\) for \(B,C\)), or use lift. To map the CHI-Square value to the distribution table, we need to find the degrees of freedom (df) and choose a significance level DF: There are 2 rows × 2 columns, so the degrees of freedom are: df=(r-1)(c-1)=(2-1)(2-1)=1 Significance level Critical CHI-Square 0.05 3.84 0.01 6.63 0.001 10.83 Since 55.56 is far greater than 10.83, Therefore, we reject the assumption that B and C are independent → there is a statistically significant association between B and C. The χ² test tells us there is an association. To determine the direction, we look at observed vs. expected values (e.g. \(400 < 450\) for \(B,C\)), or use lift. To map the CHI-Square value to the distribution table, we need to find the degrees of freedom (df) and choose a significance level DF: There are 2 rows × 2 columns, so the degrees of freedom are: df=(r-1)(c-1)=(2-1)(2-1)=1 Significance level Critical CHI-Square 0.05 3.84 0.01 6.63 0.001 10.83 Since 55.56 is far greater than 10.83, 𝑝<0.001 Therefore, we reject the assumption that B and C are independent → there is a statistically significant association between B and C.

## Slide 46: Lift and χ2 : Are They Always Good Measures?
- Null transactions: Transactions that contain neither B nor C
- Let’s examine the new dataset D
- BC (100) is much rarer than B¬C (1000) and ¬BC (1000), but there are many ¬B¬C (100000)
- Unlikely B & C will happen together!
- But, Lift(B, C) = 8.44 >> 1 (Lift shows B and C are strongly positively correlated!)
- χ2 = 670: Observed(BC) >> expected value (11.85)
- Too many null transactions may “spoil the soup”!
- B
- ¬B
- ∑row
- C
- 100
- 1000
- 1100
- ¬C
- 1000
- 100000
- 101000
- ∑col.
- 1100
- 101000
- 102100
- B
- ¬B
- ∑row
- C
- 100 (11.85)
- 1000
- 1100
- ¬C
- 1000 (988.15)
- 100000
- 101000
- ∑col.
- 1100
- 101000
- 102100
- null transactions
- Contingency table with expected values added

## Slide 47: Interestingness Measures & Null-Invariance
- Null invariance means: The number of null transactions does not matter. Does not change the measure value.
- A few interestingness measures: Some are null invariant
- Let
- are null invariant
- Essentially min, max, mean variants of
- Read-only
Notes: The table is read-only, except for the first two Null Invariance A null transaction contains neither A nor B. A measure is null-invariant if adding or removing null transactions does not change its value. p and q are null-invariant because transactions containing neither A nor B do not affect these ratios. Several null-invariant measures combine p and q in different ways: AllConf: minimum (dividing by the largest support gives us the smallest results) MaxConf: maximum Kulczynski: arithmetic mean Cosine: geometric mean sqrt{pq} (the sqr cancels the effect of larger N values, as in, it does not change with the addition of null transactions) Jaccard: also combines the occurrence of A and B without depending on null transactions. Lift is not null-invariant. Although its formula looks similar to cosine, adding null transactions changes the total number of transactions and therefore changes lift. Key idea: Null-invariant measures focus on transactions where A and/or B occur; the number of transactions containing neither does not matter.

## Slide 48: Null Invariance: An Important Property
- Why is null invariance crucial for the analysis of massive transaction data?
- Many transactions may contain neither milk nor coffee!
- Lift and 2 are not null-invariant: not good to evaluate data that contain too many or too few null transactions!
- Many measures are not null-invariant!
- Null-transactions
- w.r.t. m and c
- milk vs. coffee contingency table
Notes: Understanding the Example D1 vs. D2 – Effect of null transactions:The values involving milk and/or coffee are identical; only the number of null transactions (¬m¬c) changes from 100,000 to 100. However, Lift changes from 9.26 to 1 and χ² from 90,557 to 0. Therefore, Lift and χ² are not null-invariant. D3 vs. D4 – Effect of co-occurrence:All values are identical except mc, which increases from 100 to 1,000. Therefore, the change in the measures is due to the increased co-occurrence of milk and coffee. Lift increases from 8.44 to 25.75, indicating a stronger positive association. Strength and direction: Lift = 1: no association (independent) Lift > 1: positive association; larger values indicate a stronger positive association Lift < 1: negative association χ²: larger values provide stronger evidence that the variables are not independent, but χ² itself does not indicate direction. Direction can be determined from observed/expected counts or another measure such as Lift. One nuance for D3 vs. D4: saying the association becomes stronger is appropriate based on lift here. For \(\chi^2\), the increase from 670 to 24,740 means stronger evidence against independence, rather than directly giving a “strength and direction” in the same way lift does.

## Slide 49: Comparison of Null-Invariant Measures
- Not all null-invariant measures are created equal
- Which one is better?
- D4—D6 differentiate the null-invariant measures
- Kulc (Kulczynski 1927) holds firm and is in balance of both directional implications
- All 5 are null-invariant
- Subtle: They disagree on those cases
- 2-variable contingency table
Notes: Comparison of Null-Invariant Measures D1 vs. D2 – Null invariance D1 and D2 differ only in the number of null transactions (¬m¬c): 100,000 vs. 100. AllConf, Jaccard, Cosine, Kulc and MaxConf remain unchanged. This demonstrates that all five measures are null-invariant. D4–D6 – Comparing the measures The number of transactions containing both milk and coffee (mc) remains 1,000. However, the two directional implications become increasingly unbalanced. Example for D5: Coffee → Milk ≈ 0.91 Milk → Coffee ≈ 0.09 The measures respond differently to this imbalance: AllConf takes the weaker direction → 0.09 MaxConf takes the stronger direction → 0.91 Cosine gives an intermediate value → 0.29 Kulc averages the two directions → (0.91 + 0.09)/2 = 0.50 In D4–D6, Kulc remains around 0.50 because the increase in one directional implication balances the decrease in the other. Interpreting the Values For these measures, values range from 0 to 1. Closer to 1 → stronger co-occurrence/association according to that measure. Closer to 0 → weaker co-occurrence/association according to that measure. 1 → strongest possible association/co-occurrence. 0 → no co-occurrence of A and B. 0.5 → intermediate value.

## Slide 50: Imbalance Ratio with Kulczynski Measure
- IR (Imbalance Ratio): measures how different (imbalanced) the two directional relationships A → B and B → A are:
- Kulczynski and Imbalance Ratio (IR) together present a clear picture.
- D4–D6 have the same Kulc score (0.5), but different levels of directional imbalance:
- D4: balanced (IR = 0);
- D5: highly imbalanced (IR = 0.89);
- D6: almost completely imbalanced (IR = 0.99)
Notes: IR: ): measure the imbalance of two itemsets A and B in rule implications Kulczynski + Imbalance Ratio (IR) Kulc considers both directions, A → B and B → A, by averaging their confidences. Kulc = 0.5 tells us the average strength of the two directions. However, it does not tell us whether the two directions are balanced IR complements Kulc by measuring the imbalance between the two directions. IR = 0: balanced relationship. IR closer to 1: increasingly imbalanced relationship. IR = 1: maximum imbalance. D4–D6 example: D4: Kulc = 0.5, IR = 0 → neutral and balanced. D5: Kulc = 0.5, IR = 0.89 → neutral overall but highly imbalanced. D6: Kulc = 0.5, IR = 0.99 → neutral overall but almost completely imbalanced. Key idea:The same Kulc value can hide very different relationships. Kulc tells us the average strength of the two directions; IR tells us how balanced those two directions are.

## Slide 51: Example: Analysis of DBLP Coauthor Relationships
- Which pairs of authors are strongly related? Is A the advisor, or the advisee?
- Use Kulc to find Advisor-advisee, close collaborators
- DBLP: Computer science research publication bibliographic database
- > 3.8 million entries on authors, paper, venue, year, and other information
- Possible advisor–advisee relationships
Notes: DBLP Co-author Example The highlighted rows represent imbalanced co-author relationships: one author has substantially more publications than the other. Such imbalance can occur in advisor–advisee relationships, where an advisee may publish a large proportion of their work with their advisor. The example shows that different measures rank these pairs differently. Kulc gives the highlighted pairs relatively high rankings, making these relationships easier to identify than with some other measures. All three measures are null-invariant, but they answer slightly different questions. Jaccard and cosine help identify general similarity or close collaboration, whereas Kulc is more suitable here because an adviser–advisee relationship is often strongly imbalanced.

## Slide 52: What Measures to Choose for Effective Pattern Evaluation?
- Null value cases are predominant in many large datasets
- Neither milk nor coffee is in most of the baskets; neither Mike nor Jim is an author in most of the papers; ……
- Null-invariance is an important property
- Lift and χ² are not null-invariant
- Their values can be affected by the number of null transactions.
- When null transactions are predominant, use null-invariant measures such as Cosine or Kulczynski instead.
- Null-invariant measures may still respond differently to directional imbalance.
- Kulczynski + IR provides both the overall score and degree of imbalance.
