# Chap06 - Classification

## Slide 1: Chapter 6:
- Classification: Basic Concepts

## Slide 2: Outline
- Classification: Basic Concepts
- Decision Tree Induction
- Bayes Classification Methods
- Lazy Learners (or learning from your neighbors)
- Linear Classifiers
- Model Evaluation and Selection
- Techniques to Improve Classification Accuracy
- Summary

## Slide 3: Outline
- Classification: Basic Concepts
- Supervised vs. Unsupervised Learning.
- Prediction Problems
- Classification
- Decision Tree Induction
- Bayes Classification Methods
- Lazy Learners (or learning from your neighbors)
- Linear Classifiers
- Model Evaluation and Selection
- Summary

## Slide 4: Supervised vs. Unsupervised Learning (1)
- Supervised learning (classification)
- Supervision: The training data such as observations or measurements are accompanied by labels indicating the classes which they belong to
- New data is classified based on the models built from the training set
- Training Data with class label:
- Model
- Learning
- Positive
- Negative
- Training
- Instances
- Test
- Instances
- Prediction
- Model
- Outlook
- Temp
- Humidity
- Windy
- Play Golf
- Rainy
- Hot
- High
- False
- No
- Rainy
- Hot
- High
- True
- No
- Overcast
- Hot
- High
- False
- Yes
- Sunny
- Mild
- High
- False
- Yes
- Sunny
- Cool
- Normal
- False
- Yes
- Sunny
- Cool
- Normal
- True
- No
- Overcast
- Cool
- Normal
- True
- Yes
- Rainy
- Mild
- High
- False
- No

## Slide 5: Supervised vs. Unsupervised Learning (2)
- Unsupervised learning (clustering)
- The class labels of training data are unknown
- Given a set of observations or measurements, establish the possible existence of classes or clusters in the data
- clustering image regions based on similar visual features
Notes: In the aerial image, an unsupervised algorithm could group similar pixels or regions based on features such as colour, texture, or location—for example: Buildings, Roads, Vegetation, Water, Empty land

## Slide 6: Prediction Problems: Classification vs. Numeric Prediction
- Classification
- Predict categorical class labels (discrete or nominal)
- Construct a model based on the training set and the class labels (the values in a classifying attribute) and use it in classifying new data
- Numeric prediction
- Model continuous-valued functions (i.e., predict unknown numeric target for new data)
- The model learns the overall relationship in the training data and uses it to predict a numeric value for new data.
Notes: Classification: predicts an unknown categorical label. Numeric prediction/regression: predicts an unknown continuous value. The plot illustrates how numeric prediction works: x-axis: Input feature y-axis: Numeric target Blue points: known examples from the training data Red line: the relationship learned by the model For a new input value, the model uses the red line to estimate a numeric output. The input could be the size of a house and the numeric target could be its price. Given the size of a new house, the line provides an estimated price.

## Slide 7: Classification—Model Construction, Validation and Testing
- Model Construction and Training
- Model: Represented as decision trees, rules, mathematical formulas, or other forms
- Assumption: Each sample belongs to a predefined class /class label
- Training Set: The set of samples used for model construction

## Slide 8: Classification—Model Construction, Validation and Testing
- Model Validation and Testing:
- Test: Estimate accuracy of the model
- The known label of test sample VS. the classified result from the model
- Accuracy: % of test set samples that are correctly classified by the model
- Test set is independent of training set
- Validation: If the test set is used to select or refine models, it is called validation (or development) (test) set
- Model Deployment: If the accuracy is acceptable, use the model to classify new data

## Slide 9: Outline
- Classification: Basic Concepts
- Decision Tree Induction:
- Algorithm
- How to Handle Continuous Attributes
- Pro’s and Con’s
- Splitting Measures
- Bayes Classification Methods
- Lazy Learners (or learning from your neighbors)
- Linear Classifiers
- Model Evaluation and Selection
- Summary

## Slide 10: Decision Tree Induction: An Example
- outlook?
- windy?
- Humidity?
- Sunny
- Rainy
- Yes
- No
- No
- Overcast
- Yes
- High
- Normal
- True
- False
- Decision tree construction:
- A top-down, recursive, divide-and-conquer process
- Resulting tree:
- Training data set: Play Golf?
- Yes
- Outlook
- Temp
- Humidity
- Windy
- Play Golf
- Rainy
- Hot
- High
- False
- No
- Rainy
- Hot
- High
- True
- No
- Overcast
- Hot
- High
- False
- Yes
- Sunny
- Mild
- High
- False
- Yes
- Sunny
- Cool
- Normal
- False
- Yes
- Sunny
- Cool
- Normal
- True
- No
- Overcast
- Cool
- Normal
- True
- Yes
- Rainy
- Mild
- High
- False
- No
- Rainy
- Cool
- Normal
- False
- Yes
- Sunny
- Mild
- Normal
- False
- Yes
- Rainy
- Mild
- Normal
- True
- Yes
- Overcast
- Mild
- High
- True
- Yes
- Overcast
- Hot
- Normal
- False
- Yes
- Sunny
- Mild
- High
- True
- No
- https://www.saedsayad.com/decision_tree.htm

## Slide 11: Decision Tree Induction: Algorithm
- Basic algorithm
- Tree is constructed in a top-down, recursive, divide-and-conquer manner
- At start, all the training examples are at the root
- Examples are partitioned recursively based on selected attributes
- On each node, attributes are selected based on the training examples on that node, and a heuristic or statistical measure (e.g., information gain, Gini index)

## Slide 12: Decision Tree Induction: Algorithm
- Conditions for stopping partitioning
- All samples for a given node belong to the same class
- There are no remaining attributes for further partitioning
- There are no samples left
- Prediction
- Majority voting is employed for classifying the leaf

## Slide 13: How to Handle Continuous-Valued Attributes?
- Method 1: Discretize continuous values and treat them as categorical values
- E.g., age: < 20, 20..30, 30..40, 40..50, > 50
- Method 2: Determine the best split point for continuous-valued attribute A
- Sort:, e.g. 15, 18, 21, 22, 24, 25, 29, 31, …
- Possible split point: (ai+ai+1)/2
- e.g., (15+18)/2 = 16.5, 19.5, 21.5, 23, 24.5, 27, 30, …
- The point with the maximum information gain for A is selected as the split-point for A
- Split: Based on split point P
- The set of tuples in D satisfying A ≤ P vs. those with A > P

## Slide 14: Decision Tree Induction: Pro’s and Con’s
- Pro’s
- White box (you understands how does it work, how to train the model)
- Easy to explain (even for non-expert)
- Easy to implement (many software)
- Efficient
- Can tolerant missing data
- No need to normalize data
- Can work on various attribute types
- Non-parametric: No assumption on data distribution, no assumption on attribute independency

## Slide 15: Decision Tree Induction: Pro’s and Con’s
- Con’s
- Unstable. Sensitive to noise
- Accuracy may be not good enough (depending on your data)
- The optimal splitting is NP. Greedy algorithms are used
- Overfitting
Notes: http://cse.msu.edu/~cse802/DecisionTrees.pdf NP: non-polynomial Decision-tree algorithms use a greedy approach: at each node, they select the best available split without checking every possible complete tree

## Slide 16: Entropy: How Mixed a Node Is?
- Entropy (Information Theory) - How pure a class is?
- Entropy measures the impurity or uncertainty of the class labels in a node
- Calculation: For a discrete variable X taking m distinct values {x1, x2, …, xm}
- Interpretation
- Higher entropy → higher uncertainty
- Lower entropy → lower uncertainty
- Suppose the target variable, Student Result, has two possible classes: Pass (4) and Fail (4). Its entropy is calculated as follows:
- log(
- m = 2
- Y
- Y
Notes: A pure node has low entropy; a mixed node has high entropy. All Pass or all Fail, entropy is 0 (Pure node) Mostly one class, entropy is between 0 and 1 (Some uncertainty) Equal Pass and Fail, entropy is 1 (Maximum uncertainty)

## Slide 17: Conditional Entropy: How Good is a Split?
- Conditional entropy
- Conditional entropy is the weighted average entropy of the child nodes. It calculates the remaining uncertainty after the split:
- We can also write it as:
- For the example:
- Students
- 4 Pass, 4 Fail
- H = 1
- 2 Pass, 0 Fail
- H = 0
- 2 Pass, 4 Fail
- H = 0.918
- High
- attendance
- Low
- attendance
Notes: Entropy measures uncertainty before splitting.Conditional entropy measures the remaining uncertainty after splitting.

## Slide 18: Information Gain: How Much Uncertainty Is Removed?
- Information gain
- Information gain measures the reduction in uncertainty produced by a split:
- where:
- : entropy before the split
- conditional entropy after splitting by
- For the student example
- Before splitting by Attendance:
- After splitting by Attendance:
- Therefore:
- Knowing the students’ attendance reduces the uncertainty about their results by 0.311 bits.
- Gain
- Students
- 4 Pass, 4 Fail
- H = 1
- 2 Pass, 0 Fail
- H = 0
- 2 Pass, 4 Fail
- H = 0.918
- High
- attendance
- Low
- attendance
- Gain
Notes: Entropy measures uncertainty before splitting.Conditional entropy measures the remaining uncertainty after splitting. Higher information gain → better separation of the classes Lower information gain → less useful split The attribute with the highest information gain is selected

## Slide 19: Untitled
- Information Gain: An Attribute Selection Measure
- Select the attribute with the highest information gain (used in typical decision tree induction algorithm: ID3/C4.5)
- Let pi be the probability that an arbitrary tuple in D belongs to class Ci, estimated by |Ci, D|/|D|
- Expected information (entropy) needed to classify a tuple in D (entropy before splitting):
- Information needed (after using A to split D into v partitions) to classify D (weighted entropy after splitting on A):
- Information gained by branching on attribute A (how much uncertainty is removed by the split):
- H
- H
- Gain(A) = H(D) - H
Notes: I : the expected information needed to classify a given sample E (entropy) : expected information based on the partitioning into subsets by A

## Slide 20: Example: Attribute Selection with Information Gain
- Example: Predicting Whether to Play Golf
- Dataset D contains 14 records describing different weather conditions. The target variable, Play Golf, has two classes:
- Yes: 9 records
- No: 5 records
- Our goal is to determine which attribute (Outlook, Temperature, Humidity, or Windy) provides the best split for predicting whether to play golf.
- Outlook
- Temp
- Humidity
- Windy
- Play Golf
- Rainy
- Hot
- High
- False
- No
- Rainy
- Hot
- High
- True
- No
- Overcast
- Hot
- High
- False
- Yes
- Sunny
- Mild
- High
- False
- Yes
- Sunny
- Cool
- Normal
- False
- Yes
- Sunny
- Cool
- Normal
- True
- No
- Overcast
- Cool
- Normal
- True
- Yes
- Rainy
- Mild
- High
- False
- No
- Rainy
- Cool
- Normal
- False
- Yes
- Sunny
- Mild
- Normal
- False
- Yes
- Rainy
- Mild
- Normal
- True
- Yes
- Overcast
- Mild
- High
- True
- Yes
- Overcast
- Hot
- Normal
- False
- Yes
- Sunny
- Mild
- High
- True
- No

## Slide 21: Example: Attribute Selection with Information Gain
- Example: Predicting Whether to Play Golf
- Dataset D contains 14 records with 9 Yes and 5 No
- Step 1: Calculate the entropy before splitting
- Calculate the entropy of the complete dataset based on the distribution of the Yes and No classes:
- The initial uncertainty about whether to play golf is 0.940
- Outlook
- Temp
- Humidity
- Windy
- Play Golf
- Rainy
- Hot
- High
- False
- No
- Rainy
- Hot
- High
- True
- No
- Overcast
- Hot
- High
- False
- Yes
- Sunny
- Mild
- High
- False
- Yes
- Sunny
- Cool
- Normal
- False
- Yes
- Sunny
- Cool
- Normal
- True
- No
- Overcast
- Cool
- Normal
- True
- Yes
- Rainy
- Mild
- High
- False
- No
- Rainy
- Cool
- Normal
- False
- Yes
- Sunny
- Mild
- Normal
- False
- Yes
- Rainy
- Mild
- Normal
- True
- Yes
- Overcast
- Mild
- High
- True
- Yes
- Overcast
- Hot
- Normal
- False
- Yes
- Sunny
- Mild
- High
- True
- No
- H
- H

## Slide 22: Example: Attribute Selection with Information Gain
- Example: Predicting Whether to Play Golf
- Dataset D contains 14 records with 9 Yes and 5 No
- Step 2: Calculate the conditional entropy after splitting on “outlook”:
- After splitting by Outlook, the remaining uncertainty about whether to play golf is 0.694
- outlook?
- Sunny
- Rainy
- Overcast
- outlook
- yes
- no
- H
- rainy
- 2
- 3
- 0.971
- overcast
- 4
- 0
- 0
- sunny
- 3
- 2
- 0.971
- H
- H
- H
Notes: Info Info Info(𝑃𝑙𝑎𝑦|𝑜𝑣𝑒𝑟𝑐𝑎𝑠𝑡)=−4/4 log⁡(4/4)−0/4 log⁡(0/4)=0 Info(𝑃𝑙𝑎𝑦|𝑠𝑢𝑛𝑛𝑦)=−3/5 log⁡(3/5)−2/5 log⁡(2/5)=0.971

## Slide 23: Example: Attribute Selection with Information Gain
- Step 3: Calculate information gain
- Information gain measures how much the split reduces the uncertainty about whether to play golf.
- For Outlook:
- Therefore, splitting by Outlook reduces the uncertainty about whether to play golf by 0.246 bits.
- Outlook
- Temp
- Humidity
- Windy
- Play Golf
- Rainy
- Hot
- High
- False
- No
- Rainy
- Hot
- High
- True
- No
- Overcast
- Hot
- High
- False
- Yes
- Sunny
- Mild
- High
- False
- Yes
- Sunny
- Cool
- Normal
- False
- Yes
- Sunny
- Cool
- Normal
- True
- No
- Overcast
- Cool
- Normal
- True
- Yes
- Rainy
- Mild
- High
- False
- No
- Rainy
- Cool
- Normal
- False
- Yes
- Sunny
- Mild
- Normal
- False
- Yes
- Rainy
- Mild
- Normal
- True
- Yes
- Overcast
- Mild
- High
- True
- Yes
- Overcast
- Hot
- Normal
- False
- Yes
- Sunny
- Mild
- High
- True
- No
- Gain(Outlook) = -
- Gain(Outlook) = H(Play) - H

## Slide 24: Example: Attribute Selection with Information Gain
- Step 4: Select the best splitting attribute
- Because Outlook has the highest information gain, it is selected as the root attribute of the decision tree.
- Temp
- Yes
- No
- H
- Hot
- 2
- 2
- ?
- Mild
- 4
- 2
- ?
- Cool
- 3
- 1
- ?
- Humidity
- Yes
- No
- H
- Normal
- 6
- 1
- ?
- High
- 3
- 4
- ?
- Windy
- Yes
- No
- H
- True
- ?
- ?
- ?
- False
- ?
- ?
- ?
- H
- Gain(A) = H(D) - H

## Slide 25: Example: Attribute Selection with Information Gain
- outlook?
- Sunny
- Rainy
- Overcast
- Yes
- outlook?
- Sunny
- Rainy
- Overcast
- outlook
- yes
- no
- rainy
- 2
- 3
- overcast
- 4
- 0
- sunny
- 3
- 2
- Outlook
- Temp
- Humidity
- Windy
- Play Golf
- Rainy
- Hot
- High
- False
- No
- Rainy
- Hot
- High
- True
- No
- Overcast
- Hot
- High
- False
- Yes
- Sunny
- Mild
- High
- False
- Yes
- Sunny
- Cool
- Normal
- False
- Yes
- Sunny
- Cool
- Normal
- True
- No
- Overcast
- Cool
- Normal
- True
- Yes
- Rainy
- Mild
- High
- False
- No
- Rainy
- Cool
- Normal
- False
- Yes
- Sunny
- Mild
- Normal
- False
- Yes
- Rainy
- Mild
- Normal
- True
- Yes
- Overcast
- Mild
- High
- True
- Yes
- Overcast
- Hot
- Normal
- False
- Yes
- Sunny
- Mild
- High
- True
- No

## Slide 26: Example: Attribute Selection with Information Gain
- Step 1: entropy of the Sunny subset (Temp, Humidity, Windy) قالت تقريبا هذي أسئلة اختياري
- Step 2: conditional entropy
- Step 3: information gain
- Step 4: best attribute
- Windy has the highest information gain, so it is selected for the Sunny branch.
- H
- Temp
- Yes
- No
- H
- Hot
- 0
- 0
- 1
- Mild
- 2
- 1
- ?
- Cool
- 1
- 1
- 1
- Humidity
- Yes
- No
- H
- Normal
- 2
- 1
- ?
- High
- 1
- 1
- 1
- Windy
- Yes
- No
- H
- True
- 0
- 2
- 0
- False
- 3
- 0
- 0
- H
- (Windy) = 0.971 – 0 = 0.971
- Attribute
- Information Gain
- Windy
- 0.971
- Temperature
- 0.020
- Humidity
- 0.020
Notes: Slide 1 — Continue Building the Tree: Process the Sunny Branch The Sunny subset contains five records: 3 Yes and 2 No Because the subset contains both classes, it is not yet a leaf node H Slide 1 — Continue Building the Tree: Process the Sunny Branch The Sunny subset contains five records: 3 Yes and 2 No Because the subset contains both classes, it is not yet a leaf node H(𝑃𝑙𝑎𝑦|𝑊𝑖𝑛𝑑𝑦, 𝑂𝑢𝑡𝑙𝑜𝑜𝑘=𝑆𝑢𝑛𝑛𝑦)

## Slide 27: Example: Attribute Selection with Information Gain
- outlook?
- Sunny
- Rainy
- Overcast
- windy?
- Yes
- No
- True
- False
- Yes
- Windy
- Yes
- No
- True
- 0
- 2
- False
- 3
- 0
- Outlook
- Temp
- Humidity
- Windy
- Play Golf
- Rainy
- Hot
- High
- False
- No
- Rainy
- Hot
- High
- True
- No
- Overcast
- Hot
- High
- False
- Yes
- Sunny
- Mild
- High
- False
- Yes
- Sunny
- Cool
- Normal
- False
- Yes
- Sunny
- Cool
- Normal
- True
- No
- Overcast
- Cool
- Normal
- True
- Yes
- Rainy
- Mild
- High
- False
- No
- Rainy
- Cool
- Normal
- False
- Yes
- Sunny
- Mild
- Normal
- False
- Yes
- Rainy
- Mild
- Normal
- True
- Yes
- Overcast
- Mild
- High
- True
- Yes
- Overcast
- Hot
- Normal
- False
- Yes
- Sunny
- Mild
- High
- True
- No
Notes: The Sunny subset contains 3 Yes and 2 No records. It is not pure, so the splitting process is repeated. Among the remaining attributes, Windy has the highest information gain. The two resulting subsets are pure: Windy = False: 3 Yes, 0 No → Yes Windy = True: 0 Yes, 2 No → No

## Slide 28: Example: Attribute Selection with Information Gain
- Step 1: entropy of the Rainy subset (Temp, Humidity, Windy)
- Step 2: conditional entropy
- Step 3: information gain
- Step 4: best attribute
- Humidity has the highest information gain, so it is selected for the Rainy branch.
- H
- Temp
- Yes
- No
- H
- Hot
- 0
- 2
- 0
- Mild
- 1
- 1
- 1
- Cool
- 1
- 0
- 0
- Humidity
- Yes
- No
- H
- Normal
- 2
- 0
- 0
- High
- 0
- 3
- 0
- Windy
- Yes
- No
- H
- True
- 1
- 1
- 1
- False
- 1
- 2
- ?
- H
- () = 0.971 – 0 = 0.971
- Attribute
- Information Gain
- Windy
- 0.020
- Temperature
- 0.571
- Humidity
- 0.971
Notes: Slide 1 — Continue Building the Tree: Process the Rainy Branch The Rainy subset contains five records: 3 Yes and 2 No Because the subset contains both classes, it is not yet a leaf node

## Slide 29: Example: Attribute Selection with Information Gain
- Humidity
- Yes
- No
- Normal
- 2
- 0
- High
- 0
- 3
- outlook?
- windy?
- Humidity?
- Sunny
- Rainy
- Yes
- No
- No
- Overcast
- Yes
- High
- Normal
- True
- False
- Yes

## Slide 30: Gain Ratio: A Refined Measure for Attribute Selection
- Problem with information gain
- Information gain measure is biased towards attributes with a large number of values
- For example, Student ID could create one branch for every student. Each branch would be pure, but the split would not help predict new cases.
- Solution: Gain ratio
- Adjusts information gain by considering how broadly the data are divided (normalizes information gain)
- The attribute with the maximum gain ratio is selected as the splitting attribute
- SplitInfo
Notes: splitInfo is the entropy of A A good attribute should produce useful class separation without creating an excessive number of branches.

## Slide 31: Outline
- Classification: Basic Concepts
- Decision Tree Induction
- Bayes Classification Methods
- Bayes’ Theorem
- Naïve Bayes Classifier
- Strength vs. Weakness
- Lazy Learners (or learning from your neighbors)
- Linear Classifiers
- Model Evaluation and Selection
- Summary

## Slide 32: Bayes' Theorem: The Picnic Question
- You are planning a picnic. When you wake up, the sky is cloudy
- What is the probability that it will rain?
- Before looking at the sky, you already know how frequently it rains. After observing that it is cloudy, you update this probability:
- How often it rains → It is cloudy → How likely is rain now?
- Bayes’ theorem helps us update the probability of a class when we observe new information
- It combines what we previously knew with new evidence:
- Previous knowledge → New evidence → Updated probability
Notes: - Probability = how likely something is, written as a fraction, decimal or percent. 5 rainy days out of 10 days = 5/10 = 0.5 = 50% - P(Rain) means “the chance of rain” - P(Rain | Cloud) means “the chance of rain, given that the morning is cloudy”. The bar | simply reads as “given that” - To find P(A | B), look only at the cases where B happened, then ask how many of those also had A

## Slide 33: Bayes' Theorem: The Picnic Question
- Suppose we examine the weather records for 100 previous days:
- 10 were rainy, so P(Rain) = 10/100 = 10%
- This is the prior probability: the probability of rain before observing today’s weather
- Today, we observe new evidence:
- The morning is cloudy
- We now want to calculate:
- P(Rain | Cloud)
- This is the posterior probability: the updated probability of rain after observing that it is cloudy
Notes: Prior: How likely is rain before looking at the sky? Evidence: The morning is cloudy Posterior: How likely is rain after observing clouds?

## Slide 34: Bayes' Theorem: Basics
- Calculating the Updated Probability:
- P(Rain): Prior probability of rain
- P(Cloud | Rain): Probability of seeing clouds when it rains
- P(Cloud): Probability of seeing clouds
- P(Rain | Cloud): Updated probability of rain after seeing clouds
Notes: Likelihood: Assuming it will rain, how likely is it that we would see clouds? If it rains, how likely is a cloudy morning? : If the morning is cloudy, how likely is rain? Likelihood: Assuming it will rain, how likely is it that we would see clouds? 𝑃("C" loud∣"Rain" ): If it rains, how likely is a cloudy morning? 𝑃("Rain" ∣"Cloud" ): If the morning is cloudy, how likely is rain?

## Slide 35: Bayes' Theorem: The Picnic Question
- Bayes’ Theorem Example: Will It Rain?
- From the records of 100 previous days:
- 10 were rainy, so P(Rain) = 10/100 = 10%
- 40 started cloudy, so P(Cloud) = 40/100 = 40%
- Half of the 10 rainy days started cloudy: 5 days, so P(Cloud | Rain) = 5/10 = 50%
- Apply Bayes’ theorem:
- Before looking at the sky, the probability of rain was 10%. After observing clouds, it increased to 12.5%.
- As an intuitive check:
Notes: Or, we can say: Today is cloudy. Look only at the 40 cloudy days: 5 of them were rainy P(Rain | Cloud) = 5/40 = 12.5% (posterior probability) The chance of rain is probably not as high as expected Bayes’ Theorem allows us to tell back and forth between posterior and likelihood (e.g., P(Rain | Cloud) and P(Cloud | Rain)), tests the reality, which is the most important trick in Bayesian Inference

## Slide 36: Bayes’ Theorem for Classification
- We use Bayes’ theorem to calculate the probability that a data sample belongs to a particular class
- X: the observed data (sample) or evidence
- C: a possible class
- P(C): prior probability of the class
- P(X|C): likelihood of observing X if the class is C
- P(C|X): posterior probability that X belongs to class C
- For classification, P(X) is the same for every class. Therefore, we compare only the likelihood × prior
- The sample is assigned to the class with the highest posterior probability.
- posterior probability
- prior probability
- likelihood
Notes: The posterior is proportional to the likelihood multiplied by the prior. For classification, we ignore the denominator, P(X), because it is the same for all possible classes. We only need to compare the numerator and select the class with the largest value. Total Probability: It is needed when P(X), the probability of the evidence, is not supplied directly and must be calculated from all possible classes. The posterior is proportional to the likelihood multiplied by the prior. For classification, we ignore the denominator, P(X), because it is the same for all possible classes. We only need to compare the numerator and select the class with the largest value. "Score for a class"="Likelihood"×"Prior" Total Probability: p(B)=∑_i▒p (B│A_i )p(A_i) It is needed when P(X), the probability of the evidence, is not supplied directly and must be calculated from all possible classes.

## Slide 37: Naive Bayes: Using Multiple Features
- Naive Bayes Classifier
- A sample usually has several features:
- For example: : cloudy, : high humidity, : strong wind, C: Rain or No Rain
- We need to calculate the likelihood of observing all these features for a particular class:
- Naive Bayes calculates this by multiplying the likelihood of each feature:
- Substitute this into the classification formula:
- Compact Form:
- Posterior score = Prior × Probability of each feature given the class
- Calculate this score for each possible class and select the class with the highest score
Notes: For three features: A naïve bayes assumption to simplify the complex dependencies: features are conditionally independent, given the class label! Based on the Bayes’ Theorem, we can derive a Bayes Classifier to compute the posterior probability of classifying an object X to a class C P (C|X) P(X|C)P(C) = P(x1|C)P(x2|x1,C)...P(xn|x1,...,C)P(C) A naïve bayes assumption to simplify the complex dependencies: features are conditionally independent, given the class label! P (C|X) P(X|C)P(C) ≈ P(x1|C)P(x2|C)...P(xn|C)P(C) Super efficient: each feature only conditions on the class (boils down to sample counting) Achieves surprisingly comparable performance For three features: 𝑃(𝐶|𝑋)∝𝑃(𝐶)𝑃(𝑥_1 |𝐶)𝑃(𝑥_2 |𝐶)𝑃(𝑥_3 |𝐶) A naïve bayes assumption to simplify the complex dependencies: features are conditionally independent, given the class label! Based on the Bayes’ Theorem, we can derive a Bayes Classifier to compute the posterior probability of classifying an object X to a class C P (C|X) ∝ P(X|C)P(C) = P(x1|C)P(x2|x1,C)...P(xn|x1,...,C)P(C) A naïve bayes assumption to simplify the complex dependencies: features are conditionally independent, given the class label! P (C|X) ∝ P(X|C)P(C) ≈ P(x1|C)P(x2|C)...P(xn|C)P(C) Super efficient: each feature only conditions on the class (boils down to sample counting) Achieves surprisingly comparable performance

## Slide 38: Naïve Bayes Classifier Example : Training Dataset
- Class:
- play golf= ‘yes’
- play golf = ‘no’
- Outlook
- Temp
- Humidity
- Windy
- Play Golf
- Rainy
- Hot
- High
- False
- No
- Rainy
- Hot
- High
- True
- No
- Overcast
- Hot
- High
- False
- Yes
- Sunny
- Mild
- High
- False
- Yes
- Sunny
- Cool
- Normal
- False
- Yes
- Sunny
- Cool
- Normal
- True
- No
- Overcast
- Cool
- Normal
- True
- Yes
- Rainy
- Mild
- High
- False
- No
- Rainy
- Cool
- Normal
- False
- Yes
- Sunny
- Mild
- Normal
- False
- Yes
- Rainy
- Mild
- Normal
- True
- Yes
- Overcast
- Mild
- High
- True
- Yes
- Overcast
- Hot
- Normal
- False
- Yes
- Sunny
- Mild
- High
- True
- No
Notes: https://www.saedsayad.com/naive_bayesian.htm

## Slide 39: Golf Example: Our Recipe
- Step 1: Count the Yes days and No days (9 Yes, 5 No, out of 14)
- Step 2: For each clue (Outlook, Temp, Humidity, Windy), count how often it appears in Yes days and in No days
- Step 3: Turn counts into fractions, e.g. 3 of the 9 Yes days were Sunny = 3/9
- Step 4: Multiply the fractions for each class
- Step 5: The bigger result wins

## Slide 40: Golf Example: Our Recipe for Classifying a New Day
- Identify the possible classes:Play = Yes or Play = No
- Write the features (clues) of the new day:Outlook = Rainy, Temperature = Cool, Humidity = High, Windy = True
- Calculate the prior probability of each class:
- Find the likelihood of each clue for each class: For example,
- Multiply the prior and likelihoods to obtain a score for each class.
- Select the class with the higher score.
Notes: Each clue is a feature and its observed value, such as Outlook = Rainy.

## Slide 41: Naïve Bayes Classifier Example P(Yes | Sunny)
- You can divide by P(X) to get the posterior probability
Notes: Let’s classify a sample base on one clue, “Sunny” We can use the original bayes theorem or the simplified version

## Slide 42: Naïve Bayes Classifier Example: P(No | Sunny)
Notes: We can normalize the scores to get the probability; however, normalisation is unnecessary when we only want to choose the class.

## Slide 43: Naïve Bayes Classifier Example: Likelihood Tables

## Slide 44: Naive Bayes Example: Classifying a New Day
- Calculate a score for each possible class (prior probability): Play = Yes and Play = No
- Calculate the score for Play = Yes, given the clues:
- Calculate the score for Play = No, given the clues:
- Compare the two scores: Score(No)>Score(Yes)
- Since 0.02057>0.00529 the predicted class is Play = No.
- Outlook
- Temp
- Humidity
- Windy
- Play
- Rainy
- Cool
- Hight
- True
- ?
Notes: The scores are enough for classification.

## Slide 45: Optional: Convert the Scores into Probabilities
- The scores can be normalised so that they add up to 1
- First, calculate the total score
- Normalise the score for Play = Yes:
- Normalise the score for Play = No:
- There is approximately a 20% probability of Yes and an 80% probability of No.
Notes: The total score is the same as P(x) = P( x | yes ) * P (yes) + P( x | no ) * P (no)

## Slide 46: Avoiding the Zero-Probability Problem
- Naïve Bayesian prediction requires each conditional probability be non-zero
- Otherwise, the predicted probability will be zero
- Example. Suppose a dataset with 1,000 tuples:
- income = low (0), income= medium (990), and income = high (10)
- Use Laplacian correction (or Laplacian estimator)
- Adding 1 (or a small integer) to each case
- Prob(income = low) = 1/(1000 + 3)
- Prob(income = medium) = (990 + 1)/(1000 + 3)
- Prob(income = high) = (10 + 1)/(1000 + 3)
- The “corrected” probability estimates are close to their “uncorrected” counterparts
Notes: For a given class, if there is no tuple whose income is low. Then given a test tuple whose income is low, its posterior probability by NB is zero and we will never predict this tuple to belong to this class

## Slide 47: Naïve Bayes Classifier: Strength vs. Weakness
- Strengths
- Fast and simple: it is mostly counting
- Often as accurate as decision trees
- Learns as it goes: each new example updates the counts
- Weaknesses
- Assumes clues are unrelated, which is rarely true
- Example: fever and cough often appear together
- Fix: Bayesian Belief Networks (Chap 7)
Notes: Strength Performance: A naïve Bayesian classifier, has comparable performance with decision tree and selected neural network classifiers Incremental: Each training example can incrementally increase/decrease the probability that a hypothesis is correct—prior knowledge can be combined with observed data Weakness Assumption: attributes conditional independence, therefore loss of accuracy E.g., Patient’s Profile: (age, family history), Patient’s Symptoms: (fever, cough), Patient’s Disease: (lung cancer, diabetes). Dependencies among these cannot be modeled by Naïve Bayes Classifier How to deal with these dependencies? Use Bayesian Belief Networks (chapter 7)

## Slide 48: Outline
- Classification: Basic Concepts
- Decision Tree Induction
- Bayes Classification Methods
- Lazy Learners (or learning from your neighbors)
- Lazy vs. Eager Learning
- Instance-Based Methods
- k-Nearest Neighbor Algorithm
- Case-Based Reasoning (CBR)
- Linear Classifiers
- Model Evaluation and Selection
- Summary

## Slide 49: Lazy vs. Eager Learning
- Lazy vs. eager learning
- Lazy learning (e.g., instance-based learning): Simply stores training data (or only minor processing) and waits until it is given a test tuple
- Eager learning (the above discussed methods): Given a set of training tuples, constructs a classification model before receiving new (e.g., test) data to classify
- Lazy: less time in training but more time in predicting
- Accuracy
- Lazy method effectively uses a richer hypothesis space since it uses many local linear functions to form an implicit global approximation to the target function
- Eager: must commit to a single hypothesis that covers the entire instance space

## Slide 50: Lazy Learner: Instance-Based Methods
- Instance-based learning:
- Store training examples and delay the processing (“lazy evaluation”) until a new instance must be classified
- Typical approaches
- k-nearest neighbor approach
- Instances represented as points in a Euclidean space.
- Locally weighted regression
- Constructs local approximation
- Case-based reasoning
- Uses symbolic representations and knowledge-based inference

## Slide 51: The k-Nearest Neighbor Algorithm
- All instances correspond to points in the n-D space
- The nearest neighbor are defined in terms of Euclidean distance, dist(X1, X2)
- Target function could be discrete- or real- valued
- For discrete-valued, k-NN returns the most common value among the k training examples nearest to xq
- Vonoroi diagram: the decision surface induced by 1-NN for a typical set of training examples
- .
- _
- +
- _
- xq
- +
- _
- _
- +
- _
- _
- +
- .
- .
- .
- .
- .

## Slide 52: Discussion on the k-NN Algorithm
- k-NN for real-valued prediction for a given unknown tuple
- Returns the mean values of the k nearest neighbors
- Distance-weighted nearest neighbor algorithm
- Weight the contribution of each of the k neighbors according to their distance to the query xq
- Give greater weight to closer neighbors
- Robust to noisy data by averaging k-nearest neighbors
- Curse of dimensionality: distance between neighbors could be dominated by irrelevant attributes
- To overcome it, axes stretch or elimination of the least relevant attributes

## Slide 53: Selection of k for kNN
- The number of neighbors k
- Small k: overfitting (high var., low bias)
- Big k: bringing too many irrelevant points (high bias, low var.)
- http://scott.fortmann-roe.com/docs/BiasVariance.html

## Slide 54: Case-Based Reasoning (CBR)
- CBR: Uses a database of problem solutions to solve new problems
- Store symbolic description (tuples or cases)—not points in a Euclidean space
- Applications: Customer-service (product-related diagnosis), legal ruling
- Methodology
- Instances represented by rich symbolic descriptions (e.g., function graphs)
- Search for similar cases, multiple retrieved cases may be combined
- Tight coupling between case retrieval, knowledge-based reasoning, and problem solving
- Challenges
- Find a good similarity metric
- Indexing based on syntactic similarity measure, and when failure, backtracking, and adapting to additional cases

## Slide 55: Outline
- Classification: Basic Concepts
- Decision Tree Induction
- Bayes Classification Methods
- Lazy Learners (or learning from your neighbors)
- Linear Classifiers
- Linear Regression Problem
- Logistic Regression
- Gradient Descent
- Model Evaluation and Selection
- Summary

## Slide 56: Linear Regression Problem: Example
- Mapping from independent attributes to continuous value: x => y
- {living area} => Price of the house
- {college; major; GPA} => Future Income
- Price of houses
- Living Area

## Slide 57: Linear Regression Problem: Model
- Linear regression
- Data: n independent objects
- Observed Value:
- p-dimensional attributes:
- Model:
- Weight vector:
- The weight vector w and bias b are the model parameter learnt by data

## Slide 58: Linear Regression Model: Solution
- Least Square Method
- Cost / Loss Function: L
- Optimization Goal: argmin
- Closed-form solution:
- (w,b)
Notes: Closed-Form Solution Direct Calculation: It provides a direct formula to calculate the optimal parameters. Efficiency: It's efficient for small datasets and simple models. Limitations: It becomes computationally expensive and impractical for large datasets and complex models. No Iterations: It doesn't involve iterative optimization. Gradient Descent Iterative Optimization: It's an iterative algorithm that starts with initial parameter values and gradually updates them to minimize the loss function. Flexibility: It can be applied to a wide range of optimization problems, including those without a closed-form solution. Scalability: It's well-suited for large datasets and complex models. Computational Cost: It requires multiple iterations, which can be computationally expensive for large datasets.

## Slide 59: Logistic Regression: General Ideas
- How to solve “classification” problems by regression?
- Key idea of Logistic Regression
- We need to transform the real value Y into a probability value [0,1]
- Sigmoid function (differentiable function) :
- Projects to
- Not only LR uses this function, but also neural network, deep learning
- The projected value changes sharply
- around zero point
- Notice that
- Sigmoid
- Function

## Slide 60: Logistic Regression: An Example
- Suppose we only consider the year as feature
- Data points are converted by sigmoid function (“activation” function)
- year
- 6
- 1 (Tenured)

## Slide 61: Logistic Regression: Model
- The prediction function to learn
- Probability that Y=1:
- are the parameters
- A single data object with attributes and class label
- Suppose the probability of , then

## Slide 62: Logistic Regression: Optimization
- Maximum Likelihood Estimation
- Where
- Log likelihood (simplified):
- There’s no closed form solution
- Gradient Descent/Ascent
Notes: Iterative Optimization: Since there's no closed-form solution for the optimal parameters, iterative optimization techniques like gradient descent are used. Closed-Form Solution Direct Calculation: It provides a direct formula to calculate the optimal parameters. Efficiency: It's efficient for small datasets and simple models. Limitations: It becomes computationally expensive and impractical for large datasets and complex models. No Iterations: It doesn't involve iterative optimization. Gradient Descent Iterative Optimization: It's an iterative algorithm that starts with initial parameter values and gradually updates them to minimize the loss function. Flexibility: It can be applied to a wide range of optimization problems, including those without a closed-form solution. Scalability: It's well-suited for large datasets and complex models. Computational Cost: It requires multiple iterations, which can be computationally expensive for large datasets.

## Slide 63: Gradient Descent - Analogy
- The Analogy:
- Imagine being lost in the mountains surrounded by fog.
- You can only feel the slope under your feet.
- To reach the bottom, the best strategy is to move downhill along the
- steepest slope.
- Gradient Descent works the same way:
- It measures how steep the “error surface” is for each parameter.
- Then it updates parameter by moving in the direction that reduces error the fastest.
- When the slope (gradient) becomes zero, it means you’ve reached a minimum point.
Notes: Cost Function: Used to measure the error or "cost" of the model for given parameters. Minimizing the cost function indirectly maximizes the log-likelihood.

## Slide 64: Gradient Descent
- Gradient Descent is an iterative optimization algorithm for finding the minimum of a function (e.g., the negative log likelihood)
- For a function F(x) at a point a, F(x) decreases fastest if we go in the direction of the negative gradient of a
- When the gradient is zero, we arrive at the local minimum
- Step size
- New Position
- (after the step)
- Old Position
- (before the step)
- Gradient term – derivative of f w.r.t an
Notes: The gradient of the log-likelihood function is calculated with respect to the model parameters. The model parameters are updated in the direction of the negative gradient to maximize the log-likelihood α is the learning rate, which controls the step size. The process continues until the gradient becomes sufficiently small or a maximum number of iterations is reached. Cost Function: Used to measure the error or "cost" of the model for given parameters. Minimizing the cost function indirectly maximizes the log-likelihood.

## Slide 65: Gradient Descent - learning rate
- The size of these steps is called the learning rate.
- High learning rate:
- Cover more ground each step
- Risk overshooting the lowest point since the slope of the hill is constantly changing.
- Very low learning rate:
- Move confidently in the direction of the negative gradient.
- Calculating the gradient is time-consuming.
Notes: α is the, which controls the step size. Source: Gradient descent — Statistics and Machine Learning in Python 0.5 documentation

## Slide 66: Outline
- Classification: Basic Concepts
- Decision Tree Induction
- Bayes Classification Methods
- Lazy Learners (or learning from your neighbors)
- Linear Classifiers
- Model Evaluation and Selection
- Classifier Evaluation Metrics
- Training Error VS Testing Error
- Cross-Validation
- ROC Curves
- Summary

## Slide 67: Model Evaluation and Selection
- Evaluation metrics
- How can we measure accuracy?
- Other metrics to consider?
- Use validation test set of class-labeled tuples instead of training set when assessing accuracy
- Methods for estimating a classifier’s accuracy
- Holdout method
- Cross-validation
- Bootstrap (not covered)
- Comparing classifiers:
- ROC Curves

## Slide 68: Classifier Evaluation Metrics: Confusion Matrix
- Actual class\Predicted class
- play_golf = yes
- play_golf = no
- Total
- play_golf = yes
- 6954
- 46
- 7000
- play_golf = no
- 412
- 2588
- 3000
- Total
- 7366
- 2634
- 10000
- Confusion Matrix:
- In a confusion matrix w. m classes, CMi,j indicates # of tuples in class i that were labeled by the classifier as class j
- May have extra rows/columns to provide totals
- Example of Confusion Matrix:
- Actual class\Predicted class
- C1
- ¬ C1
- C1
- True Positives (TP)
- False Negatives (FN)
- ¬ C1
- False Positives (FP)
- True Negatives (TN)

## Slide 69: Classifier Evaluation Metrics: Accuracy, Error Rate, Sensitivity and Specificity
- Classifier accuracy, or recognition rate
- Percentage of test set tuples that are correctly classified
- Accuracy = (TP + TN)/All
- Error rate: 1 – accuracy, or
- Error rate = (FP + FN)/All
- A\P
- C
- ¬C
- C
- TP
- FN
- P
- ¬C
- FP
- TN
- N
- P’
- N’
- All
- Class imbalance problem
- One class may be rare
- E.g., fraud, or HIV-positive
- Significant majority of the negative class and minority of the positive class
- Measures handle the class imbalance problem
- Sensitivity (recall): True positive recognition rate
- Sensitivity = TP/P
- Specificity: True negative recognition rate
- Specificity = TN/N
- Real-world truth
- Predictions

## Slide 70: Classifier Evaluation Metrics: Precision and Recall, and F-measures
- Precision: Exactness: what % of tuples that the classifier labeled as positive are actually positive?
- Recall: Completeness: what % of positive tuples did the classifier label as positive?
- Range: [0, 1]
- https://en.wikipedia.org/wiki/Precision_and_recall
- A\P
- C
- ¬C
- C
- TP
- FN
- P
- ¬C
- FP
- TN
- N
- P’
- N’
- All
Notes: Left half: actual positives (P) Right half: actual negatives (N) Inside circle: predicted positive (P’) Outside circle: predicted negative (N’)

## Slide 71: Classifier Evaluation Metrics: Precision and Recall, and F-measures
- The “inverse” relationship between precision & recall
- We want one number to say if a classifier is good or not
- F measure (or F-score): harmonic mean of precision and recall
- In general, it is the weighted measure of precision & recall
- F1-measure (balanced F-measure)
- That is, when β = 1,
- Assigning β times as much weight to recall as to precision
Notes: 1/alpha - 1 = beta^2

## Slide 72: Classifier Evaluation Metrics: Example
- Actual Class\Predicted class
- cancer = yes
- cancer = no
- Total
- cancer = yes
- 90
- 210
- 300
- cancer = no
- 140
- 9560
- 9700
- Total
- 230
- 9770
- 10000
- Use the same confusion matrix, calculate the measure just introduced
- Sensitivity =
- Specificity =
- Accuracy =
- Error rate =
- Precision =
- Recall =
- F1 =
Notes: Sensitivity = TP/P = 90/300 = 30% Specificity = TN/N = 9560/9700 = 98.56% Accuracy = (TP + TN)/All = (90+9560)/10000 = 96.50% Error rate = (FP + FN)/All = (140 + 210)/10000 = 3.50% Precision = TP/(TP + FP) = 90/(90 + 140) = 90/230 = 39.13% Recall = TP/ (TP + FN) = 90/(90 + 210) = 90/300 = 30.00% F1 = 2 P × R /(P + R) = 2 × 39.13% × 30.00%/(39.13% + 30%) = 33.96%

## Slide 73: Classifier Evaluation Metrics: Example
- Actual Class\Predicted class
- cancer = yes
- cancer = no
- Total
- cancer = yes
- 90
- 210
- 300
- cancer = no
- 140
- 9560
- 9700
- Total
- 230
- 9770
- 10000
- Use the same confusion matrix, calculate the measure just introduced
- Sensitivity = TP/P = 90/300 = 30%
- Specificity = TN/N = 9560/9700 = 98.56%
- Accuracy = (TP + TN)/All = (90+9560)/10000 = 96.50%
- Error rate = (FP + FN)/All = (140 + 210)/10000 = 3.50%
- Precision = TP/(TP + FP) = 90/(90 + 140) = 90/230 = 39.13%
- Recall = TP/ (TP + FN) = 90/(90 + 210) = 90/300 = 30.00%
- F1 = 2 P × R /(P + R) = 2 × 39.13% × 30.00%/(39.13% + 30%) = 33.96%
Notes: Sensitivity = TP/P = 90/300 = 30% Specificity = TN/N = 9560/9700 = 98.56% Accuracy = (TP + TN)/All = (90+9560)/10000 = 96.50% Error rate = (FP + FN)/All = (140 + 210)/10000 = 3.50% Precision = TP/(TP + FP) = 90/(90 + 140) = 90/230 = 39.13% Recall = TP/ (TP + FN) = 90/(90 + 210) = 90/300 = 30.00% F1 = 2 P × R /(P + R) = 2 × 39.13% × 30.00%/(39.13% + 30%) = 33.96%

## Slide 74: Training Error VS Testing Error
- 74
- overfitting
- underfitting

## Slide 75: Classifier Evaluation: Holdout
- Holdout method
- Given data is randomly partitioned into two independent sets
- Training set (e.g., 2/3) for model construction
- Test set (e.g., 1/3) for accuracy estimation
- Repeated random sub-sampling validation: a variation of holdout
- Repeat holdout k times, accuracy = avg. of the accuracies obtained

## Slide 76: Classifier Evaluation: Cross-Validation
- Cross-validation (k-fold, where k = 10 is most popular)
- Randomly partition the data into k mutually exclusive subsets, each approximately equal size
- At i-th iteration, use Di as test set and others as training set
- Leave-one-out: k folds where k = # of tuples, for small sized data
- *Stratified cross-validation*: folds are stratified so that class distribution, in each fold is approximately the same as that in the initial data

## Slide 77: Model Selection: ROC Curves
- ROC (Receiver Operating Characteristics) curves: for visual comparison of classification models
- Originated from signal detection theory
- Shows the trade-off between the true positive rate and the false positive rate
- The area under the ROC curve (AUC: Area Under Curve) is a measure of the accuracy of the model
- Rank the test tuples in decreasing order: the one that is most likely to belong to the positive class appears at the top of the list
- The closer to the diagonal line (i.e., the closer the area is to 0.5), the less accurate is the model
- Vertical axis represents the true positive rate (TP/P)
- Horizontal axis rep. the false positive rate (FP/N)
- The plot also shows a diagonal line
- A model with perfect accuracy will have an area of 1.0
- False positive rate
- True positive rate

## Slide 78: Summary
- Classification: Model construction from a set of training data
- Effective and scalable methods
- Decision tree induction, Bayes classification methods, lazy learners, linear classifier
- No single method has been found to be superior over all others for all data sets
- Evaluation metrics: Accuracy, sensitivity, specificity, precision, recall, F measure
- Model evaluation: Holdout, cross-validation, bootstrapping, ROC curves (AUC)

## Slide 79: Useful Links
- https://victorzhou.com/blog/information-gain/#:~:text=Information%20Gain%20is%20calculated%20for,chosen%20by%20maximizing%20Information%20Gain.
- 79
