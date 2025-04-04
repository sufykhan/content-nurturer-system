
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
    ],
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Identify the Pattern",
        content: `
          <p>Based on the problem description, which algorithm pattern would be most appropriate?</p>
          <p>We need to find a substring without repeating characters.</p>
        `,
        options: [
          "Sliding Window",
          "Two Pointers",
          "Dynamic Programming",
          "Hash Table"
        ],
        explanation: "[FEEDBACK] The Sliding Window pattern is perfect for this problem as we need to track a dynamic range of characters without repetition.",
        hint: "Consider how you might expand and shrink a window of characters dynamically as you process the string.",
        isInteractive: true
      },
      {
        stepNumber: 2,
        title: "Step 2: Choose the Approach",
        content: `
          <p>Which specific approach within the Sliding Window pattern would be most efficient?</p>
        `,
        options: [
          "Sliding Window with Hash Map",
          "Sliding Window with Fixed Size",
          "Sliding Window with Counter",
          "Brute Force with Validation"
        ],
        explanation: "[FEEDBACK] A Sliding Window with Hash Map allows us to track character positions efficiently and detect duplicates in O(1) time.",
        hint: "What data structure allows you to quickly check if a character has been seen before and where it occurred?",
        isInteractive: true
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `
          <p>Let's implement the solution using a sliding window with a hash map:</p>
          <ol>
            <li>Use two pointers to represent the window: left and right</li>
            <li>Use a hash map to store the most recent position of each character</li>
            <li>Expand the window by moving the right pointer</li>
            <li>If we find a duplicate, move the left pointer to the right of the previous occurrence</li>
            <li>Keep track of the maximum window size seen so far</li>
          </ol>
        `,
        codeSamples: {
          javascript: `function lengthOfLongestSubstring(s) {
  const charMap = new Map();
  let maxLength = 0;
  let left = 0;
  
  for (let right = 0; right < s.length; right++) {
    const currentChar = s[right];
    
    // If we've seen this character before and it's in our current window
    if (charMap.has(currentChar) && charMap.get(currentChar) >= left) {
      // Move left pointer to the right of the previous occurrence
      left = charMap.get(currentChar) + 1;
    }
    
    // Update the position of the current character
    charMap.set(currentChar, right);
    
    // Update the maximum length
    maxLength = Math.max(maxLength, right - left + 1);
  }
  
  return maxLength;
}`
        },
        explanation: "This solution uses a sliding window approach with a hash map to track character positions. When we encounter a duplicate character, we move the left boundary of our window to shrink it appropriately.",
        hint: "Pay attention to how we update the left pointer when we find a duplicate character. We only move it if the duplicate is part of our current window."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `
          <p>Let's analyze the time and space complexity of our solution:</p>
          <ul>
            <li><strong>Time Complexity:</strong> O(n) where n is the length of the string. We process each character exactly once.</li>
            <li><strong>Space Complexity:</strong> O(min(m, n)) where m is the size of the character set and n is the length of the string. In the worst case, the hash map can store up to min(m, n) entries.</li>
          </ul>
          <p>For most practical purposes, the space complexity can be considered O(1) since the size of the character set is typically fixed (e.g., ASCII or Unicode).</p>
        `,
        explanation: "Our solution achieves optimal time complexity by examining each character only once. The space complexity depends on the number of unique characters in the string, but is bounded by the size of the character set.",
        hint: "Consider what happens in the best and worst cases for this algorithm. How does the performance change based on the input string characteristics?"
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
    ],
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Identify the Pattern",
        content: `
          <p>Based on the problem description, which algorithm pattern would be most appropriate?</p>
          <p>We need to find all combinations that sum to a target value.</p>
        `,
        options: [
          "Backtracking",
          "Dynamic Programming",
          "Greedy Algorithm",
          "Divide and Conquer"
        ],
        explanation: "[FEEDBACK] Backtracking is ideal for this problem because we need to explore all possible combinations and can reuse numbers.",
        hint: "We need to explore different paths and potentially backtrack when a path doesn't work out. Which algorithm is designed for this exploration pattern?",
        isInteractive: true
      },
      {
        stepNumber: 2,
        title: "Step 2: Design the Recursion",
        content: `
          <p>How should we design our recursive backtracking function?</p>
        `,
        options: [
          "With a current sum and index parameter",
          "With only a remaining target parameter",
          "With a fixed-size array approach",
          "With a purely iterative approach"
        ],
        explanation: "[FEEDBACK] Using a current sum parameter and index allows us to efficiently track our progress and control which candidates we consider.",
        hint: "What information do we need to track in each recursive call to avoid redundant work and maintain our combination correctly?",
        isInteractive: true
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `
          <p>Let's implement a backtracking solution:</p>
          <ol>
            <li>Define a recursive helper function that tracks current combination, current sum, and starting index</li>
            <li>Base case: if current sum equals target, add the combination to results</li>
            <li>Base case: if current sum exceeds target, return (backtrack)</li>
            <li>For each candidate from the starting index, include it and make a recursive call</li>
            <li>Remove the last candidate before trying the next one (backtracking)</li>
          </ol>
        `,
        codeSamples: {
          javascript: `function combinationSum(candidates, target) {
  const results = [];
  
  function backtrack(combination, currentSum, startIndex) {
    // Base case: if we've reached the target sum
    if (currentSum === target) {
      results.push([...combination]);
      return;
    }
    
    // Base case: if we've exceeded the target sum
    if (currentSum > target) {
      return;
    }
    
    // Try each candidate from the starting index
    for (let i = startIndex; i < candidates.length; i++) {
      // Add the current candidate to our combination
      combination.push(candidates[i]);
      
      // Recursively find combinations including this candidate
      // Note: we use i, not i+1, because we can reuse the same number
      backtrack(combination, currentSum + candidates[i], i);
      
      // Backtrack: remove the last candidate before trying the next one
      combination.pop();
    }
  }
  
  // Start the backtracking process
  backtrack([], 0, 0);
  return results;
}`
        },
        explanation: "This solution uses backtracking to find all valid combinations. We explore each possible combination by recursively adding candidates and backtracking when needed. The key insight is that we can reuse the same number by passing the current index to the recursive call.",
        hint: "Pay close attention to how we use the startIndex parameter to control which candidates to consider in each recursive call. This prevents duplicate combinations and ensures efficiency."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `
          <p>Let's analyze the time and space complexity of our solution:</p>
          <ul>
            <li><strong>Time Complexity:</strong> O(N^(T/M)) where N is the number of candidates, T is the target value, and M is the minimum value among the candidates. This is because the maximum depth of our recursion tree is T/M.</li>
            <li><strong>Space Complexity:</strong> O(T/M) for the recursion stack, plus the space for storing the results.</li>
          </ul>
          <p>The time complexity analysis for backtracking problems is often an upper bound, and the actual performance may be better depending on the input.</p>
        `,
        explanation: "The complexity of this problem depends on how many valid combinations exist. The backtracking approach efficiently prunes invalid paths, but still needs to explore all valid combinations.",
        hint: "Think about the tree of recursion calls. How deep can this tree go? How many branches does each node have? This helps understand the time complexity."
      }
    ]
  },
  // For all the remaining problems, add solutionSteps array with at least the structure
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
    ],
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Identify the Pattern",
        content: `<p>This problem involves searching in a grid, which suggests using a backtracking or graph traversal approach.</p>`,
        options: [
          "Backtracking with DFS",
          "Dynamic Programming",
          "BFS",
          "Greedy Algorithm"
        ],
        explanation: "Backtracking with DFS allows us to explore all possible paths in the grid to form the word.",
        hint: "Consider what happens when you reach a dead end in your search - you need to backtrack and try another path."
      },
      {
        stepNumber: 2,
        title: "Step 2: Plan the Approach",
        content: `<p>How should we organize our search through the grid?</p>`,
        options: [
          "Start from each cell and try to form the word",
          "Start with the word and try to find it in the grid",
          "Use a hash map to track characters",
          "Sort the characters first"
        ],
        explanation: "We need to try starting from each cell in the grid and see if we can form the word from there.",
        hint: "Each cell could potentially be the start of the word."
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `<p>Let's implement the DFS backtracking approach.</p>`,
        code: `function exist(board, word) {
  const rows = board.length;
  const cols = board[0].length;
  
  function dfs(r, c, index) {
    // Base cases
    if (index === word.length) return true;
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[index]) return false;
    
    // Mark as visited
    const temp = board[r][c];
    board[r][c] = '#';
    
    // Try all four directions
    const found = dfs(r+1, c, index+1) || dfs(r-1, c, index+1) || 
                 dfs(r, c+1, index+1) || dfs(r, c-1, index+1);
    
    // Restore the cell
    board[r][c] = temp;
    
    return found;
  }
  
  // Try starting from each cell
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  
  return false;
}`,
        explanation: "This solution uses DFS to explore all possible paths from each cell. We temporarily mark visited cells to avoid cycles.",
        hint: "Remember to restore the cell value after exploration to ensure it's available for other paths."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `<p>Time Complexity: O(N * 4^L) where N is the number of cells and L is the length of the word.</p>
        <p>Space Complexity: O(L) for the recursion stack.</p>`,
        explanation: "Each cell can be the start of the word, and from each position we have up to 4 choices. The depth of recursion is bounded by the word length.",
        hint: "The branching factor is 4 (four directions) and the depth is the word length, leading to 4^L paths from each starting cell."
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
    ],
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Identify the Pattern",
        content: `<p>This is a linked list problem that requires finding the middle element.</p>`,
        options: [
          "Two Pointers",
          "Hash Table",
          "Stack",
          "Binary Search"
        ],
        explanation: "The two-pointer technique is perfect for finding the middle of a linked list without knowing its length in advance.",
        hint: "Think about how you might use multiple pointers moving at different speeds to find the middle."
      },
      {
        stepNumber: 2,
        title: "Step 2: Choose the Approach",
        content: `<p>Which specific two-pointer approach would be most efficient?</p>`,
        options: [
          "Fast and Slow Pointers",
          "Left and Right Boundary Pointers",
          "Two Pointers with Counter",
          "Multiple Pass Approach"
        ],
        explanation: "Fast and slow pointers allow us to find the middle in a single pass without counting the nodes.",
        hint: "If one pointer moves twice as fast as the other, what happens when the fast pointer reaches the end?"
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `<p>Let's implement the fast and slow pointer approach.</p>`,
        code: `function middleNode(head) {
  let slow = head;
  let fast = head;
  
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  
  return slow;
}`,
        explanation: "Using two pointers, the fast pointer moves twice as fast as the slow pointer. When the fast pointer reaches the end, the slow pointer will be at the middle.",
        hint: "Make sure to handle both even and odd length lists correctly."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `<p>Time Complexity: O(N) where N is the number of nodes in the linked list.</p>
        <p>Space Complexity: O(1) as we only use two pointers regardless of list size.</p>`,
        explanation: "We traverse the list once, so the time complexity is linear. We use constant extra space.",
        hint: "This is optimal as we must examine at least half the nodes to find the middle."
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
    ],
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Identify the Pattern",
        content: `<p>This is a binary tree problem that requires comparing two trees for equality.</p>`,
        options: [
          "Tree Traversal",
          "Dynamic Programming",
          "Breadth-First Search",
          "Sliding Window"
        ],
        explanation: "Tree traversal, specifically a recursive approach, is well-suited for comparing tree structures.",
        hint: "Consider how you would compare two trees node by node."
      },
      {
        stepNumber: 2,
        title: "Step 2: Choose the Traversal",
        content: `<p>Which traversal approach would be most appropriate?</p>`,
        options: [
          "Recursive DFS",
          "Iterative BFS",
          "Iterative DFS with Stack",
          "Morris Traversal"
        ],
        explanation: "Recursive DFS is elegant and straightforward for comparing tree structures.",
        hint: "Recursion naturally mirrors the tree structure, making it ideal for this problem."
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `<p>Let's implement a recursive solution to check if two trees are identical.</p>`,
        code: `function isSameTree(p, q) {
  // Base cases
  if (p === null && q === null) return true;
  if (p === null || q === null) return false;
  if (p.val !== q.val) return false;
  
  // Recursively check left and right subtrees
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`,
        explanation: "This solution recursively compares each node in both trees. If both trees are null, they're identical. If only one is null or values differ, they're not identical.",
        hint: "The recursive approach naturally handles the tree structure, checking each corresponding node pair."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `<p>Time Complexity: O(N) where N is the number of nodes in the smaller tree.</p>
        <p>Space Complexity: O(H) where H is the height of the tree, due to the recursion stack.</p>`,
        explanation: "We visit each node once, so the time complexity is linear. The space complexity depends on the tree height due to the recursion stack.",
        hint: "In the worst case (skewed tree), the space complexity could be O(N), but for balanced trees it's O(log N)."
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
    ],
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Identify the Pattern",
        content: `<p>This is a binary tree problem that requires traversing nodes level by level.</p>`,
        options: [
          "Breadth-First Search (BFS)",
          "Depth-First Search (DFS)",
          "Divide and Conquer",
          "Dynamic Programming"
        ],
        explanation: "BFS is the natural choice for level-order traversal, as it processes nodes level by level.",
        hint: "Think about how you would visit all nodes on one level before moving to the next."
      },
      {
        stepNumber: 2,
        title: "Step 2: Choose the Implementation",
        content: `<p>Which implementation approach would be most appropriate?</p>`,
        options: [
          "Queue-based BFS",
          "Recursive DFS with Level Tracking",
          "Multiple Pass Approach",
          "Iterative with Counter"
        ],
        explanation: "Queue-based BFS is the standard and most intuitive way to implement level-order traversal.",
        hint: "A queue helps process nodes in the correct order, level by level."
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `<p>Let's implement a queue-based BFS solution.</p>`,
        code: `function levelOrder(root) {
  if (!root) return [];
  
  const result = [];
  const queue = [root];
  
  while (queue.length > 0) {
    const levelSize = queue.length;
    const currentLevel = [];
    
    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();
      currentLevel.push(node.val);
      
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    
    result.push(currentLevel);
  }
  
  return result;
}`,
        explanation: "This solution uses a queue to process nodes level by level. For each level, we process all nodes currently in the queue, which represent that level.",
        hint: "The key insight is using the queue length at the start of each iteration to determine how many nodes belong to the current level."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `<p>Time Complexity: O(N) where N is the number of nodes in the tree.</p>
        <p>Space Complexity: O(N) for the queue and result array.</p>`,
        explanation: "We visit each node exactly once, so the time complexity is linear. The space complexity is also linear due to the queue and result storage.",
        hint: "In the worst case, the queue could contain all leaf nodes at the last level, which can be up to N/2 nodes in a perfect binary tree."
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
    ],
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Identify the Pattern",
        content: `<p>This problem requires finding products without using division, suggesting a prefix/suffix approach.</p>`,
        options: [
          "Prefix and Suffix Products",
          "Dynamic Programming",
          "Sliding Window",
          "Two Pointers"
        ],
        explanation: "Using prefix and suffix products allows us to compute the result without division and in O(n) time.",
        hint: "Consider how you might use running products from both directions to solve this problem."
      },
      {
        stepNumber: 2,
        title: "Step 2: Design the Approach",
        content: `<p>How should we implement the prefix/suffix product approach?</p>`,
        options: [
          "Two-pass approach",
          "Single pass with extra space",
          "Brute force with optimization",
          "Logarithmic transformation"
        ],
        explanation: "A two-pass approach allows us to compute prefix and suffix products efficiently.",
        hint: "First calculate products from left to right, then from right to left, combining the results."
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `<p>Let's implement the two-pass prefix/suffix product approach.</p>`,
        code: `function productExceptSelf(nums) {
  const n = nums.length;
  const result = new Array(n).fill(1);
  
  // First pass: compute prefix products
  let leftProduct = 1;
  for (let i = 0; i < n; i++) {
    result[i] = leftProduct;
    leftProduct *= nums[i];
  }
  
  // Second pass: compute suffix products and multiply with prefix products
  let rightProduct = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= rightProduct;
    rightProduct *= nums[i];
  }
  
  return result;
}`,
        explanation: "This solution computes products without using division. First, we calculate the product of all elements to the left of each element, then multiply it by the product of all elements to the right.",
        hint: "After the first pass, result[i] contains the product of all numbers before nums[i]. After the second pass, it also includes the product of all numbers after nums[i]."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `<p>Time Complexity: O(N) where N is the length of the input array.</p>
        <p>Space Complexity: O(1) excluding the output array.</p>`,
        explanation: "We make two passes through the array, each taking linear time. We use constant extra space besides the result array.",
        hint: "This solution meets the requirement of O(n) time complexity and doesn't use division."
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
    ],
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Identify the Pattern",
        content: `<p>This problem involves finding the next greater element, suggesting a stack-based approach.</p>`,
        options: [
          "Monotonic Stack",
          "Dynamic Programming",
          "Two Pointers",
          "Greedy Algorithm"
        ],
        explanation: "A monotonic stack is ideal for finding the next greater element efficiently.",
        hint: "Consider how you might use a stack to keep track of temperatures that haven't yet found a warmer day."
      },
      {
        stepNumber: 2,
        title: "Step 2: Design the Stack Approach",
        content: `<p>How should we use a stack to solve this problem?</p>`,
        options: [
          "Stack of indices",
          "Stack of temperature values",
          "Stack of temperature pairs",
          "Stack with counters"
        ],
        explanation: "Using a stack of indices allows us to calculate the days difference when we find a warmer temperature.",
        hint: "By storing indices instead of values, we can easily compute the number of days between temperatures."
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `<p>Let's implement the monotonic stack approach.</p>`,
        code: `function dailyTemperatures(T) {
  const n = T.length;
  const result = new Array(n).fill(0);
  const stack = []; // stack of indices
  
  for (let i = 0; i < n; i++) {
    // While we have temperatures on the stack and current temp is warmer
    while (stack.length > 0 && T[i] > T[stack[stack.length - 1]]) {
      const prevIndex = stack.pop();
      result[prevIndex] = i - prevIndex;
    }
    
    // Add current index to the stack
    stack.push(i);
  }
  
  return result;
}`,
        explanation: "This solution uses a monotonic decreasing stack of indices. When we find a warmer temperature, we pop indices from the stack and calculate how many days they had to wait.",
        hint: "The stack maintains temperatures that haven't yet found a warmer day, in decreasing order."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `<p>Time Complexity: O(N) where N is the length of the temperature array.</p>
        <p>Space Complexity: O(N) for the stack in the worst case.</p>`,
        explanation: "Each element is pushed and popped at most once, resulting in O(N) operations. The stack can contain up to N elements in the worst case (monotonically decreasing temperatures).",
        hint: "Although there's a nested while loop, each element is processed at most twice (once when pushing to the stack, once when popping), maintaining linear time complexity."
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
    ],
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Understand the Data Structure",
        content: `<p>A Trie (Prefix Tree) is specialized for string operations and efficient prefix matching.</p>`,
        options: [
          "Node-based tree structure",
          "Hash table implementation",
          "Linked list approach",
          "Array-based storage"
        ],
        explanation: "A node-based tree structure is the standard implementation for tries, with each node representing a character.",
        hint: "Think about how each character in a word can be represented as a node in a tree."
      },
      {
        stepNumber: 2,
        title: "Step 2: Design the Trie Node",
        content: `<p>How should we design the trie node structure?</p>`,
        options: [
          "Map of characters to child nodes with end-of-word flag",
          "Array of 26 pointers for lowercase letters",
          "Binary encoding of characters",
          "Character arrays with pointers"
        ],
        explanation: "Using a map of characters to child nodes allows for flexibility and supports any character set.",
        hint: "Each node needs to track its children and whether it represents the end of a word."
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `<p>Let's implement the Trie class with the required methods.</p>`,
        code: `class Trie {
  constructor() {
    this.root = {};
    this.endSymbol = '*';
  }
  
  insert(word) {
    let node = this.root;
    
    for (const char of word) {
      if (!node[char]) {
        node[char] = {};
      }
      node = node[char];
    }
    
    node[this.endSymbol] = true;
  }
  
  search(word) {
    let node = this.root;
    
    for (const char of word) {
      if (!node[char]) {
        return false;
      }
      node = node[char];
    }
    
    return node[this.endSymbol] === true;
  }
  
  startsWith(prefix) {
    let node = this.root;
    
    for (const char of prefix) {
      if (!node[char]) {
        return false;
      }
      node = node[char];
    }
    
    return true;
  }
}`,
        explanation: "This implementation uses objects (maps) to represent trie nodes. The endSymbol marks the end of a word. The insert method adds a word to the trie, search checks if a word exists, and startsWith checks if there's any word with the given prefix.",
        hint: "The key insight is using objects to represent nodes and traversing the trie character by character for all operations."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `<p>Time Complexity:</p>
        <ul>
          <li>Insert: O(m) where m is the length of the word</li>
          <li>Search: O(m) where m is the length of the word</li>
          <li>StartsWith: O(m) where m is the length of the prefix</li>
        </ul>
        <p>Space Complexity: O(n*m) where n is the number of words and m is the average word length.</p>`,
        explanation: "All operations traverse the word/prefix character by character, resulting in linear time complexity with respect to the string length. The space complexity depends on the total number of characters across all words.",
        hint: "The worst-case space complexity occurs when there's minimal overlap between words, requiring separate nodes for most characters."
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
    ],
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Identify the Pattern",
        content: `<p>This problem requires finding pairs that sum to a target value, suggesting a hash-based approach.</p>`,
        options: [
          "Hash Map",
          "Two Pointers",
          "Binary Search",
          "Brute Force"
        ],
        explanation: "A hash map allows us to check for complements in constant time, making it efficient for this problem.",
        hint: "Think about how you can use a data structure to quickly look up if a specific value exists in the array."
      },
      {
        stepNumber: 2,
        title: "Step 2: Design the Approach",
        content: `<p>How should we use a hash map to solve this problem?</p>`,
        options: [
          "Store visited numbers and their indices",
          "Pre-compute all possible pairs",
          "Store frequency of each number",
          "Sort first, then use two pointers"
        ],
        explanation: "Storing visited numbers and their indices allows us to check if the complement exists in a single pass.",
        hint: "For each number, we can check if its complement (target - number) has already been seen."
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `<p>Let's implement the hash map approach.</p>`,
        code: `function twoSum(nums, target) {
  const numMap = new Map();
  
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    
    if (numMap.has(complement)) {
      return [numMap.get(complement), i];
    }
    
    numMap.set(nums[i], i);
  }
  
  return []; // No solution found
}`,
        explanation: "This solution uses a hash map to store each number and its index. For each number, we check if its complement exists in the map. If found, we return both indices.",
        hint: "The key insight is checking for the complement before adding the current number to the map, to handle cases where the same number is used twice."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `<p>Time Complexity: O(N) where N is the length of the input array.</p>
        <p>Space Complexity: O(N) for the hash map.</p>`,
        explanation: "We process each element once and hash map operations are O(1), resulting in linear time complexity. The space complexity is also linear due to the hash map storage.",
        hint: "This is optimal for this problem, as we must examine each element at least once to find the solution."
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
    ],
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Identify the Pattern",
        content: `<p>This problem involves finding the maximum difference between two elements where the smaller element comes before the larger one.</p>`,
        options: [
          "One-pass approach",
          "Dynamic Programming",
          "Divide and Conquer",
          "Two pointers"
        ],
        explanation: "A one-pass approach tracking the minimum price and maximum profit is elegant and efficient.",
        hint: "Consider how you can track both the minimum price seen so far and the maximum profit possible."
      },
      {
        stepNumber: 2,
        title: "Step 2: Design the Approach",
        content: `<p>How should we implement the one-pass approach?</p>`,
        options: [
          "Track minimum price and maximum profit",
          "Calculate all possible profits, then find maximum",
          "Sort the array first",
          "Use a stack to track prices"
        ],
        explanation: "Tracking the minimum price and updating the maximum profit as we iterate through the array is most efficient.",
        hint: "As you scan through the array, update your minimum buy price and check if selling today would give a better profit."
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `<p>Let's implement the one-pass approach with minimum price tracking.</p>`,
        code: `function maxProfit(prices) {
  if (prices.length <= 1) return 0;
  
  let minPrice = prices[0];
  let maxProfit = 0;
  
  for (let i = 1; i < prices.length; i++) {
    // Update the maximum profit if selling at the current price is better
    maxProfit = Math.max(maxProfit, prices[i] - minPrice);
    
    // Update the minimum price seen so far
    minPrice = Math.min(minPrice, prices[i]);
  }
  
  return maxProfit;
}`,
        explanation: "This solution scans through the prices once, keeping track of the minimum price seen so far and the maximum profit possible. For each price, we check if selling at that price would give a better profit than what we've seen before.",
        hint: "The key insight is that the best buying day is the one with the lowest price before the selling day."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `<p>Time Complexity: O(N) where N is the length of the prices array.</p>
        <p>Space Complexity: O(1) as we only use two variables regardless of input size.</p>`,
        explanation: "We process each price once with constant time operations, resulting in linear time complexity. We use constant extra space.",
        hint: "This is optimal for this problem, as we must examine each price at least once to find the solution."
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
    ],
    solutionSteps: [
      {
        stepNumber: 1,
        title: "Step 1: Identify the Pattern",
        content: `<p>This is a binary tree problem that requires finding the maximum depth/height.</p>`,
        options: [
          "Tree Traversal",
          "Dynamic Programming",
          "BFS",
          "Divide and Conquer"
        ],
        explanation: "Tree traversal, especially recursive DFS, is well-suited for finding the maximum depth of a tree.",
        hint: "Consider how the depth of a tree relates to the depths of its subtrees."
      },
      {
        stepNumber: 2,
        title: "Step 2: Choose the Approach",
        content: `<p>Which specific approach would be most elegant for this problem?</p>`,
        options: [
          "Recursive DFS",
          "Iterative BFS",
          "Iterative DFS with Stack",
          "Bottom-up traversal"
        ],
        explanation: "Recursive DFS is particularly elegant for this problem due to its simplicity and natural mapping to the problem structure.",
        hint: "The maximum depth can be defined recursively in terms of the depths of child subtrees."
      },
      {
        stepNumber: 3,
        title: "Step 3: Implement Solution",
        content: `<p>Let's implement a recursive DFS solution to find the maximum depth.</p>`,
        code: `function maxDepth(root) {
  // Base case: empty tree has depth 0
  if (root === null) return 0;
  
  // Recursive case: depth is 1 + maximum depth of left or right subtree
  const leftDepth = maxDepth(root.left);
  const rightDepth = maxDepth(root.right);
  
  return 1 + Math.max(leftDepth, rightDepth);
}`,
        explanation: "This recursive solution computes the maximum depth by finding the maximum depth of the left and right subtrees, then adding 1 for the current node.",
        hint: "The base case handles empty trees, while the recursive case computes the depth based on the maximum depth of the subtrees."
      },
      {
        stepNumber: 4,
        title: "Step 4: Analyze Complexity",
        content: `<p>Time Complexity: O(N) where N is the number of nodes in the tree.</p>
        <p>Space Complexity: O(H) where H is the height of the tree, due to the recursion stack.</p>`,
        explanation: "We visit each node exactly once, resulting in linear time complexity. The space complexity depends on the height of the tree due to the recursion stack.",
        hint: "In the worst case (skewed tree), the space complexity could be O(N), but for balanced trees it's O(log N)."
      }
    ]
  }
];
