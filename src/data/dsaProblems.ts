import { DSAProblem, TestCase } from '@/types/course';

export function findProblemById(id: string): DSAProblem | undefined {
  return problems.find(problem => problem.id === id);
}

export const problems: DSAProblem[] = [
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
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Identify the Pattern",
        content: `
          <p>Based on the problem description, which algorithm pattern would be most efficient to solve this problem?</p>
          <p>We have a <strong>sorted array</strong> and need to find a target value efficiently.</p>
        `,
        options: [
          "Binary Search",
          "Two Pointers",
          "Sliding Window",
          "Brute Force"
        ],
        explanation: "[FEEDBACK] Binary search is the most efficient way to search a sorted array in O(log N) time compared to linear search which takes O(N) time.",
        hint: "Look at the array characteristics. It's sorted, which is a key clue. What's the optimal search strategy for sorted arrays?",
        isInteractive: true
      },
      {
        stepNumber: 2,
        title: "Step 2: Choose the Template",
        content: `
          <p>Which Binary Search template would be most appropriate for this problem?</p>
          <p>Consider what we're looking for and what needs to be returned.</p>
        `,
        options: [
          "Template I: Basic Binary Search",
          "Template II: Binary Search with Pre-processing",
          "Template III: Binary Search with Post-processing",
          "Template IV: Binary Search on Answer"
        ],
        explanation: "[FEEDBACK] Template I is sufficient since we're searching for an exact value in a sorted array and returning its index (or -1 if not found).",
        hint: "Consider what you're searching for. Is it a direct match or something more complex? Do you need to process the result after finding a potential match?",
        isInteractive: true
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `
          <p>Now, let's implement the Binary Search algorithm to solve this problem:</p>
          <p>Remember key steps:</p>
          <ol>
            <li>Initialize pointers to the start and end of the array</li>
            <li>Calculate the middle index</li>
            <li>Compare target with middle element</li>
            <li>Adjust search space based on comparison</li>
            <li>Return index if found, or -1 if not found</li>
          </ol>
        `,
        codeSamples: {
          javascript: `function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (nums[mid] === target) {
      return mid;
    } else if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  
  return -1;
}`,
          python: `def binary_search(nums, target):
    left = 0
    right = len(nums) - 1
    
    while left <= right:
        mid = (left + right) // 2
        
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
            
    return -1`,
          java: `public int binarySearch(int[] nums, int target) {
    int left = 0;
    int right = nums.length - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (nums[mid] == target) {
            return mid;
        } else if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return -1;
}`,
          cpp: `int binarySearch(vector<int>& nums, int target) {
    int left = 0;
    int right = nums.size() - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (nums[mid] == target) {
            return mid;
        } else if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return -1;
}`,
          c: `int binarySearch(int* nums, int numsSize, int target) {
    int left = 0;
    int right = numsSize - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (nums[mid] == target) {
            return mid;
        } else if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return -1;
}`
        },
        explanation: "This implementation maintains two pointers, left and right, and narrows down the search space by half in each iteration, achieving O(log n) time complexity.",
        hint: "Remember the key components of binary search: calculating the middle index, comparing with target, and updating search boundaries. Make sure to handle the base case when the target is not found."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `
          <p>Let's analyze the time and space complexity of our solution:</p>
          <ul>
            <li><strong>Time Complexity:</strong> O(log n) - In each step, we reduce the search space by half.</li>
            <li><strong>Space Complexity:</strong> O(1) - We only use a constant amount of extra space regardless of input size.</li>
          </ul>
          <h3>Why is Binary Search O(log n)?</h3>
          <p>Consider an array of size n:</p>
          <ul>
            <li>After 1st comparison: at most n/2 elements remain</li>
            <li>After 2nd comparison: at most n/4 elements remain</li>
            <li>After 3rd comparison: at most n/8 elements remain</li>
            <li>...</li>
            <li>After k comparisons: at most n/2^k elements remain</li>
          </ul>
          <p>When only 1 element remains: n/2^k = 1, so n = 2^k, thus k = log₂(n)</p>
        `,
        explanation: "Binary search achieves O(log n) time complexity because it divides the problem size in half with each step. This is much more efficient than linear search (O(n)) for large datasets.",
        hint: "Think about how the input size affects the number of operations. For binary search, what happens to the search space in each iteration? How does this translate to computational steps?"
      }
    ]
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
    ],
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Identify the Pattern",
        content: `
          <p>Based on the problem description, which algorithm pattern would be most appropriate for this problem?</p>
          <p>We need to change connected pixels with the same color starting from a given pixel.</p>
        `,
        options: [
          "Graph Traversal (DFS/BFS)",
          "Dynamic Programming",
          "Greedy Algorithm",
          "Binary Search"
        ],
        explanation: "[FEEDBACK] Graph traversal using DFS or BFS is ideal for this problem as we need to visit all connected pixels with the same original color.",
        hint: "Think about how pixels are connected and how we need to explore adjacent pixels. What algorithm is best for exploring connected components?",
        isInteractive: true
      },
      {
        stepNumber: 2,
        title: "Step 2: Choose the Approach",
        content: `
          <p>Which specific approach would be most efficient for flood fill?</p>
          <p>Consider how we need to traverse connected pixels.</p>
        `,
        options: [
          "Depth-First Search (DFS)",
          "Breadth-First Search (BFS)",
          "Union-Find",
          "Iterative Scanning"
        ],
        explanation: "[FEEDBACK] DFS is a simple and efficient approach for flood fill because we can recursively explore all connected pixels with the same color.",
        hint: "Between DFS and BFS, one is slightly easier to implement for this specific problem. Which one uses the call stack to naturally track the pixels to process?",
        isInteractive: true
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `
          <p>Let's implement the Flood Fill algorithm using DFS:</p>
          <p>Key steps:</p>
          <ol>
            <li>Check if the starting pixel already has the new color (to avoid infinite loops)</li>
            <li>Get the original color to identify connected pixels</li>
            <li>Use recursive DFS to fill all connected pixels with the same original color</li>
            <li>Check bounds and original color match in each recursive call</li>
          </ol>
        `,
        codeSamples: {
          javascript: `function floodFill(image, sr, sc, color) {
  // If starting pixel already has the new color, no change needed
  if (image[sr][sc] === color) return image;
  
  const originalColor = image[sr][sc];
  const rows = image.length;
  const cols = image[0].length;
  
  function dfs(r, c) {
    // Check boundaries and if current pixel has original color
    if (r < 0 || r >= rows || c < 0 || c >= cols || image[r][c] !== originalColor) {
      return;
    }
    
    // Change color of current pixel
    image[r][c] = color;
    
    // Recursively fill adjacent pixels
    dfs(r+1, c); // Down
    dfs(r-1, c); // Up
    dfs(r, c+1); // Right
    dfs(r, c-1); // Left
  }
  
  dfs(sr, sc);
  return image;
}`,
          python: `def flood_fill(image, sr, sc, color):
    rows, cols = len(image), len(image[0])
    original_color = image[sr][sc]
    
    # If starting pixel already has the new color, no change needed
    if original_color == color:
        return image
    
    def dfs(r, c):
        # Check boundaries and if current pixel has original color
        if r < 0 or r >= rows or c < 0 or c >= cols or image[r][c] != original_color:
            return
        
        # Change color of current pixel
        image[r][c] = color
        
        # Recursively fill adjacent pixels
        dfs(r+1, c)  # Down
        dfs(r-1, c)  # Up
        dfs(r, c+1)  # Right
        dfs(r, c-1)  # Left
    
    dfs(sr, sc)
    return image`
        },
        explanation: "This implementation uses DFS to recursively fill all connected pixels that have the same original color. We first check if the starting pixel already has the target color to avoid unnecessary work.",
        hint: "Remember to check boundary conditions and avoid infinite loops by changing the color before making recursive calls. Also, be careful not to modify pixels that don't match the original color."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `
          <p>Let's analyze the time and space complexity of our solution:</p>
          <ul>
            <li><strong>Time Complexity:</strong> O(n) where n is the number of pixels in the image. In the worst case, we might have to visit all pixels (if they all have the same original color and are connected).</li>
            <li><strong>Space Complexity:</strong> O(n) for the recursion call stack. In the worst case, this could be all pixels in the image.</li>
          </ul>
          <h3>Alternative BFS Approach</h3>
          <p>While we used DFS, a BFS approach using a queue would also work well and would have the same complexity.</p>
          <p>The main difference is that BFS would fill pixels layer by layer (first all immediate neighbors, then neighbors of neighbors, etc.), while DFS goes as deep as possible along one path before backtracking.</p>
        `,
        explanation: "The time complexity is O(n) because in the worst case, we might visit all pixels in the image. The space complexity is also O(n) due to the recursion stack in DFS.",
        hint: "Think about what happens in the worst-case scenario where all pixels have the same color and are connected. How many pixels would be processed? How deep could the recursion stack get?"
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
