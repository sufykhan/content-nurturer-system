export interface TestCase {
  input: string;
  expectedOutput: string;
}

export interface SolutionStep {
  title: string;
  content: string;
  code?: string;
  options?: string[];
  helpText?: string;
}

export interface Problem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  examples: string;
  codeTemplate: string;
  codeTemplates?: {
    [key: string]: string;
  };
  language: string;
  status: 'completed' | 'timed' | 'incomplete';
  testCases: TestCase[];
  patternHint?: string;
  solution?: {
    steps: SolutionStep[];
  };
}

export const problems: Problem[] = [
  {
    id: "binary-search",
    title: "Binary Search",
    difficulty: "Easy",
    description: `
      <p>Given a sorted array of <code>n</code> integers and a target value, return the 
      index of the target in the array. If the target is not found, return <code>-1</code>.</p>
      <p>The algorithm must run in O(log N) time.</p>
    `,
    examples: `Input: nums = [-1,0,3,5,9,12], target = 9
Output: 4
Explanation: 9 is found at index 4.

Input: nums = [-1,0,3,5,9,12], target = 2
Output: -1
Explanation: 2 is not found in the array.`,
    codeTemplate: `function binarySearch(nums, target) {
  // Write your solution here
  
}`,
    codeTemplates: {
      javascript: `function binarySearch(nums, target) {
  // Write your solution here
  
}`,
      python: `def binary_search(nums, target):
    # Write your solution here
    
    return -1`,
      java: `public class Solution {
    public int binarySearch(int[] nums, int target) {
        // Write your solution here
        
        return -1;
    }
}`,
      cpp: `int binarySearch(vector<int>& nums, int target) {
    // Write your solution here
    
    return -1;
}`,
      c: `int binarySearch(int* nums, int numsSize, int target) {
    // Write your solution here
    
    return -1;
}`
    },
    language: "javascript",
    status: "timed",
    patternHint: "This problem involves searching in a sorted array efficiently. Binary search is an optimal approach when you need to find an element in a sorted collection with O(log N) time complexity.",
    testCases: [
      {
        input: "1 3 5 7 8\n5",
        expectedOutput: "2"
      },
      {
        input: "1 2 3 4 5\n1",
        expectedOutput: "0"
      },
      {
        input: "1 2 3 4 5\n6",
        expectedOutput: "-1"
      }
    ],
    solution: {
      steps: [
        {
          title: "Step 1: Understand the Problem",
          content: `<p>Before we start coding, let's make sure we understand what we need to do:</p>
          <ul>
            <li>We have a sorted array of integers.</li>
            <li>We need to find the index of a target value in this array.</li>
            <li>If the target is not found, we return -1.</li>
            <li>We need to use binary search to achieve O(log n) time complexity.</li>
          </ul>`,
          helpText: "Make sure you understand the problem before attempting to solve it."
        },
        {
          title: "Step 2: Design an Algorithm",
          content: `<p>Binary search works as follows:</p>
          <ol>
            <li>Set left pointer to the start of the array and right pointer to the end.</li>
            <li>While left ≤ right, calculate the middle index.</li>
            <li>If the element at the middle index equals the target, return the middle index.</li>
            <li>If the target is less than the element at middle, search the left half.</li>
            <li>If the target is greater than the element at middle, search the right half.</li>
            <li>If the target is not found, return -1.</li>
          </ol>`,
          helpText: "Binary search is efficient for sorted arrays."
        },
        {
          title: "Step 3: Implementation",
          content: `<p>Now let's implement the binary search algorithm:</p>`,
          code: `function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  
  while (left <= right) {
    // Calculate middle index using integer division
    const mid = Math.floor((left + right) / 2);
    
    // If target is found at mid, return mid
    if (nums[mid] === target) {
      return mid;
    } 
    // If target is less than element at mid, search left half
    else if (nums[mid] > target) {
      right = mid - 1;
    } 
    // If target is greater than element at mid, search right half
    else {
      left = mid + 1;
    }
  }
  
  // Target not found
  return -1;
}`,
          helpText: "Pay attention to the stopping condition and boundary updates."
        },
        {
          title: "Step 4: Analyze Time & Space Complexity",
          content: `<p>Let's analyze the time and space complexity of our solution:</p>
          <ul>
            <li><strong>Time Complexity:</strong> O(log n) - In each step we reduce the search space by half.</li>
            <li><strong>Space Complexity:</strong> O(1) - We only use a constant amount of extra space.</li>
          </ul>`,
          options: [
            "O(N) time, O(1) space",
            "O(log N) time, O(1) space",
            "O(log N) time, O(log N) space",
            "O(N log N) time, O(1) space"
          ],
          helpText: "Binary search has logarithmic time complexity."
        }
      ]
    }
  },
  {
    id: "flood-fill",
    title: "Flood Fill",
    difficulty: "Easy",
    description: `
      <p>An image is represented by an m x n integer grid where each cell represents a pixel value.</p>
      <p>Implement the flood fill algorithm, given a starting pixel coordinate (sr, sc) and new color value.</p>
      <p>The flood fill algorithm changes the color of the starting pixel, plus any pixels connected 4-directionally to that pixel (and so on).</p>
    `,
    examples: `Input: image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2
Output: [[2,2,2],[2,2,0],[2,0,1]]`,
    codeTemplate: `function floodFill(image, sr, sc, color) {
  // Write your solution here
  
}`,
    codeTemplates: {
      javascript: `function floodFill(image, sr, sc, color) {
  // Write your solution here
  
}`,
      python: `def flood_fill(image, sr, sc, color):
    # Write your solution here
    
    return image`,
      java: `class Solution {
    public int[][] floodFill(int[][] image, int sr, int sc, int color) {
        // Write your solution here
        
        return image;
    }
}`,
      cpp: `vector<vector<int>> floodFill(vector<vector<int>>& image, int sr, int sc, int color) {
    // Write your solution here
    
    return image;
}`,
      c: `void floodFillHelper(int** image, int imageSize, int* imageColSize, int sr, int sc, int color, int originalColor) {
    // Write your solution here
}

int** floodFill(int** image, int imageSize, int* imageColSize, int sr, int sc, int color, int* returnSize, int** returnColumnSizes) {
    // Write your solution here
    
    return image;
}`
    },
    language: "javascript",
    status: "incomplete",
    patternHint: "This problem is a classic graph traversal problem. Consider using depth-first search (DFS) or breadth-first search (BFS) to visit all connected cells with the same original color.",
    testCases: [
      {
        input: "[[1,1,1],[1,1,0],[1,0,1]]\n1\n1\n2",
        expectedOutput: "[[2,2,2],[2,2,0],[2,0,1]]"
      }
    ]
  },
  {
    id: "longest-substring-without-repeating",
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    description: `
      <p>Given a string, find the length of the longest substring without repeating characters.</p>
    `,
    examples: `Input: "abcabcbb"
Output: 3
Explanation: The answer is "abc", with the length of 3.`,
    codeTemplate: `function lengthOfLongestSubstring(s) {
  // Write your solution here
  
}`,
    codeTemplates: {
      javascript: `function lengthOfLongestSubstring(s) {
  // Write your solution here
  
}`,
      python: `def length_of_longest_substring(s):
    # Write your solution here
    
    return 0`,
      java: `public class Solution {
    public int lengthOfLongestSubstring(String s) {
        // Write your solution here
        
        return 0;
    }
}`,
      cpp: `int lengthOfLongestSubstring(string s) {
    // Write your solution here
    
    return 0;
}`,
      c: `int lengthOfLongestSubstring(char* s) {
    // Write your solution here
    
    return 0;
}`
    },
    language: "javascript",
    status: "incomplete",
    patternHint: "This problem can be solved efficiently using the Sliding Window pattern with a hash map to track character positions. Think about expanding the window when adding new characters and shrinking it when duplicates are found.",
    testCases: [
      {
        input: "abcabcbb",
        expectedOutput: "3"
      }
    ]
  },
  {
    id: "combination-sum",
    title: "Combination Sum",
    difficulty: "Medium",
    description: `
      <p>Given an array of distinct integers and a target sum, return all unique combinations where chosen numbers sum to the target.</p>
      <p>You may use the same number multiple times.</p>
    `,
    examples: `Input: candidates = [2,3,6,7], target = 7
Output: [[2,2,3],[7]]`,
    codeTemplate: `function combinationSum(candidates, target) {
  // Write your solution here
  
}`,
    codeTemplates: {
      javascript: `function combinationSum(candidates, target) {
  // Write your solution here
  
}`,
      python: `def combination_sum(candidates, target):
    # Write your solution here
    
    return []`,
      java: `public class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        // Write your solution here
        
        return new ArrayList<>();
    }
}`,
      cpp: `vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
    // Write your solution here
    
    return vector<vector<int>>();
}`,
      c: `int** combinationSum(int* candidates, int candidatesSize, int target, int* returnSize, int** returnColumnSizes) {
    // Write your solution here
    
    return NULL;
}`
    },
    language: "javascript",
    status: "incomplete",
    testCases: [
      {
        input: "[2,3,6,7]\n7",
        expectedOutput: "[[2,2,3],[7]]"
      }
    ]
  },
  {
    id: "word-search",
    title: "Word Search",
    difficulty: "Medium",
    description: `
      <p>Given an m x n grid of characters and a word, return true if the word exists in the grid.</p>
      <p>The word can be constructed from letters adjacent horizontally or vertically.</p>
    `,
    examples: `Input: board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"
Output: true`,
    codeTemplate: `function exist(board, word) {
  // Write your solution here
  
}`,
    codeTemplates: {
      javascript: `function exist(board, word) {
  // Write your solution here
  
}`,
      python: `def exist(board, word):
    # Write your solution here
    
    return False`,
      java: `class Solution {
    public boolean exist(char[][] board, String word) {
        // Write your solution here
        
        return false;
    }
}`,
      cpp: `bool exist(vector<vector<char>>& board, string word) {
    // Write your solution here
    
    return false;
}`,
      c: `int exist(char** board, int boardSize, int* boardColSize, char* word) {
    // Write your solution here
    
    return 0;
}`
    },
    language: "javascript",
    status: "incomplete",
    testCases: [
      {
        input: `[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]]\n"ABCCED"`,
        expectedOutput: "true"
      }
    ]
  },
  {
    id: "middle-of-linked-list",
    title: "Middle of the Linked List",
    difficulty: "Easy",
    description: `
      <p>Given a singly linked list, return the middle node of the linked list.</p>
      <p>If there are two middle nodes, return the second middle node.</p>
    `,
    examples: `Input: [1,2,3,4,5]
Output: Node with value 3`,
    codeTemplate: `function middleNode(head) {
  // Write your solution here
  
}`,
    codeTemplates: {
      javascript: `function middleNode(head) {
  // Write your solution here
  
}`,
      python: `def middle_node(head):
    # Write your solution here
    
    return None`,
      java: `class Solution {
    public ListNode middleNode(ListNode head) {
        // Write your solution here
        
        return null;
    }
}`,
      cpp: `ListNode* middleNode(ListNode* head) {
    // Write your solution here
    
    return nullptr;
}`,
      c: `struct ListNode* middleNode(struct ListNode* head) {
    // Write your solution here
    
    return NULL;
}`
    },
    language: "javascript",
    status: "incomplete",
    testCases: [
      {
        input: "[1,2,3,4,5]",
        expectedOutput: "3"
      }
    ]
  },
  {
    id: "same-tree",
    title: "Same Tree",
    difficulty: "Easy",
    description: `
      <p>Given two binary trees, check if they are the same.</p>
      <p>Two binary trees are considered the same if they are structurally identical and have the same values at each node.</p>
    `,
    examples: `Input: p = [1,2,3], q = [1,2,3]
Output: true`,
    codeTemplate: `function isSameTree(p, q) {
  // Write your solution here
  
}`,
    codeTemplates: {
      javascript: `function isSameTree(p, q) {
  // Write your solution here
  
}`,
      python: `def is_same_tree(p, q):
    # Write your solution here
    
    return True`,
      java: `class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        // Write your solution here
        
        return true;
    }
}`,
      cpp: `bool isSameTree(TreeNode* p, TreeNode* q) {
    // Write your solution here
    
    return true;
}`,
      c: `int isSameTree(struct TreeNode* p, struct TreeNode* q) {
    // Write your solution here
    
    return 1;
}`
    },
    language: "javascript",
    status: "incomplete",
    testCases: [
      {
        input: "[1,2,3]\n[1,2,3]",
        expectedOutput: "true"
      }
    ]
  },
  {
    id: "binary-tree-level-order",
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    description: `
      <p>Given a binary tree, return the level order traversal of its nodes' values.</p>
      <p>(i.e., from left to right, level by level).</p>
    `,
    examples: `Input: [3,9,20,null,null,15,7]
Output: [[3],[9,20],[15,7]]`,
    codeTemplate: `function levelOrder(root) {
  // Write your solution here
  
}`,
    codeTemplates: {
      javascript: `function levelOrder(root) {
  // Write your solution here
  
}`,
      python: `def level_order(root):
    # Write your solution here
    
    return []`,
      java: `class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        // Write your solution here
        
        return new ArrayList<>();
    }
}`,
      cpp: `vector<vector<int>> levelOrder(TreeNode* root) {
    // Write your solution here
    
    return vector<vector<int>>();
}`,
      c: `int** levelOrder(struct TreeNode* root, int* returnSize, int** returnColumnSizes) {
    // Write your solution here
    
    return NULL;
}`
    },
    language: "javascript",
    status: "incomplete",
    testCases: [
      {
        input: "[3,9,20,null,null,15,7]",
        expectedOutput: "[[3],[9,20],[15,7]]"
      }
    ]
  },
  {
    id: "product-of-array-except-self",
    title: "Product of Array Except Self",
    difficulty: "Medium",
    description: `
      <p>Given an array of integers, return an array where each element is the product of all elements except itself.</p>
      <p>Note: You cannot use division and must run in O(n) time.</p>
    `,
    examples: `Input: [1,2,3,4]
Output: [24,12,8,6]`,
    codeTemplate: `function productExceptSelf(nums) {
  // Write your solution here
  
}`,
    codeTemplates: {
      javascript: `function productExceptSelf(nums) {
  // Write your solution here
  
}`,
      python: `def product_except_self(nums):
    # Write your solution here
    
    return []`,
      java: `public class Solution {
    public int[] productExceptSelf(int[] nums) {
        // Write your solution here
        
        return new int[0];
    }
}`,
      cpp: `vector<int> productExceptSelf(vector<int>& nums) {
    // Write your solution here
    
    return vector<int>();
}`,
      c: `int* productExceptSelf(int* nums, int numsSize, int* returnSize) {
    // Write your solution here
    
    return NULL;
}`
    },
    language: "javascript",
    status: "incomplete",
    testCases: [
      {
        input: "[1,2,3,4]",
        expectedOutput: "[24,12,8,6]"
      }
    ]
  },
  {
    id: "daily-temperatures",
    title: "Daily Temperatures",
    difficulty: "Medium",
    description: `
      <p>Given an array of daily temperatures, return an array where each element is the number of days to wait until a warmer temperature.</p>
      <p>If there is no future day with a warmer temperature, put 0 instead.</p>
    `,
    examples: `Input: [73,74,75,71,69,72,76,73]
Output: [1,1,4,2,1,1,0,0]`,
    codeTemplate: `function dailyTemperatures(T) {
  // Write your solution here
  
}`,
    codeTemplates: {
      javascript: `function dailyTemperatures(T) {
  // Write your solution here
  
}`,
      python: `def daily_temperatures(T):
    # Write your solution here
    
    return []`,
      java: `class Solution {
    public int[] dailyTemperatures(int[] T) {
        // Write your solution here
        
        return new int[0];
    }
}`,
      cpp: `vector<int> dailyTemperatures(vector<int>& T) {
    // Write your solution here
    
    return vector<int>();
}`,
      c: `int* dailyTemperatures(int* T, int TSize, int* returnSize) {
    // Write your solution here
    
    return NULL;
}`
    },
    language: "javascript",
    status: "incomplete",
    testCases: [
      {
        input: "[73,74,75,71,69,72,76,73]",
        expectedOutput: "[1,1,4,2,1,1,0,0]"
      }
    ]
  },
  {
    id: "implement-trie",
    title: "Implement Trie (Prefix Tree)",
    difficulty: "Medium",
    description: `
      <p>Implement a trie with insert, search, and startsWith methods.</p>
      <p>A trie is a tree-like data structure that stores a dynamic set of strings.</p>
    `,
    examples: `Input:
["Trie", "insert", "search", "search", "startsWith", "insert", "search"]
[[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]]
Output:
[null, null, true, false, true, null, true]`,
    codeTemplate: `class Trie {
  constructor() {
    // Initialize your data structure here
  }
  
  insert(word) {
    // Write your code here
  }
  
  search(word) {
    // Write your code here
  }
  
  startsWith(prefix) {
    // Write your code here
  }
}`,
    codeTemplates: {
      javascript: `class Trie {
  constructor() {
    // Initialize your data structure here
  }
  
  insert(word) {
    // Write your code here
  }
  
  search(word) {
    // Write your code here
  }
  
  startsWith(prefix) {
    // Write your code here
  }
}`,
      python: `class Trie:
    def __init__(self):
        # Initialize your data structure here
        
    def insert(self, word):
        # Write your code here
        
    def search(self, word):
        # Write your code here
        
    def startsWith(self, prefix):
        # Write your code here
        
    def __repr__(self):
        return "Trie()"
`,
      java: `class Trie {
    public Trie() {
        // Initialize your data structure here
    }
    
    public void insert(String word) {
        // Write your code here
    }
    
    public boolean search(String word) {
        // Write your code here
        return false;
    }
    
    public boolean startsWith(String prefix) {
        // Write your code here
        return false;
    }
}`,
      cpp: `class Trie {
public:
    Trie() {
        // Initialize your data structure here
    }
    
    void insert(string word) {
        // Write your code here
    }
    
    bool search(string word) {
        // Write your code here
        return false;
    }
    
    bool startsWith(string prefix) {
        // Write your code here
        return false;
    }
}`,
      c: `struct Trie {
    // Initialize your data structure here
};

void trie_insert(struct Trie* root, char* word) {
    // Write your code here
}

bool trie_search(struct Trie* root, char* word) {
    // Write your code here
    return false;
}

bool trie_startsWith(struct Trie* root, char* prefix) {
    // Write your code here
    return false;
}`
    },
    language: "javascript",
    status: "incomplete",
    testCases: [
      {
        input: `["Trie", "insert", "search", "search", "startsWith", "insert", "search"]\n[[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]]`,
        expectedOutput: "[null, null, true, false, true, null, true]"
      }
    ]
  },
  {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    description: `
      <p>Given an array of integers and a target sum, return indices of the two numbers such that they add up to target.</p>
      <p>You may assume that each input would have exactly one solution, and you may not use the same element twice.</p>
    `,
    examples: `Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].`,
    codeTemplate: `function twoSum(nums, target) {
  // Write your solution here
  
}`,
    codeTemplates: {
      javascript: `function twoSum(nums, target) {
  // Write your solution here
  
}`,
      python: `def two_sum(nums, target):
    # Write your solution here
    
    return []`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here
        
        return new int[0];
    }
}`,
      cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    // Write your solution here
    
    return vector<int>();
}`,
      c: `int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    // Write your solution here
    
    return NULL;
}`
    },
    language: "javascript",
    status: "incomplete",
    testCases: [
      {
        input: "[2,7,11,15]\n9",
        expectedOutput: "[0,1]"
      }
    ]
  },
  {
    id: "best-time-to-buy-sell",
    title: "Best Time to Buy and Sell Stock",
    difficulty: "Easy",
    description: `
      <p>You are given an array of prices where prices[i] is the price of a given stock on the ith day.</p>
      <p>You want to maximize your profit by choosing a single day to buy and a different day in the future to sell.</p>
      <p>Return the maximum profit, or 0 if no profit is possible.</p>
    `,
    examples: `Input: prices = [7,1,5,3,6,4]
Output: 5
Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.`,
    codeTemplate: `function maxProfit(prices) {
  // Write your solution here
  
}`,
    codeTemplates: {
      javascript: `function maxProfit(prices) {
  // Write your solution here
  
}`,
      python: `def max_profit(prices):
    # Write your solution here
    
    return 0`,
      java: `class Solution {
    public int maxProfit(int[] prices) {
        // Write your solution here
        
        return 0;
    }
}`,
      cpp: `int maxProfit(vector<int>& prices) {
    // Write your solution here
    
    return 0;
}`,
      c: `int maxProfit(int* prices, int pricesSize) {
    // Write your solution here
    
    return 0;
}`
    },
    language: "javascript",
    status: "incomplete",
    testCases: [
      {
        input: "[7,1,5,3,6,4]",
        expectedOutput: "5"
      }
    ]
  },
  {
    id: "maximum-depth-binary-tree",
    title: "Maximum Depth of Binary Tree",
    difficulty: "Easy",
    description: `
      <p>Given the root of a binary tree, return its maximum depth.</p>
      <p>A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.</p>
    `,
    examples: `Input: root = [3,9,20,null,null,15,7]
Output: 3`,
    codeTemplate: `function maxDepth(root) {
  // Write your solution here
  
}`,
    codeTemplates: {
      javascript: `function maxDepth(root) {
  // Write your solution here
  
}`,
      python: `def max_depth(root):
    # Write your solution here
    
    return 0`,
      java: `class Solution {
    public int maxDepth(TreeNode root) {
        // Write your solution here
        
        return 0;
    }
}`,
      cpp: `int maxDepth(TreeNode* root) {
    // Write your solution here
    
    return 0;
}`,
      c: `int maxDepth(struct TreeNode* root) {
    // Write your solution here
    
    return 0;
}`
    },
    language: "javascript",
    status: "incomplete",
    testCases: [
      {
        input: "[3,9,20,null,null,15,7]",
        expectedOutput: "3"
      }
    ]
  }
];

export function findProblemById(id: string): Problem | undefined {
  return problems.find(problem => problem.id === id);
}
