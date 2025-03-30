
interface StepContentData {
  title: string;
  content: string;
  options?: string[];
  code?: string;
  codeSamples?: {
    [key: string]: string;
  };
  explanation?: string;
  hint?: string;
}

export function getStepContent(
  step: number, 
  selectedOptionNumber: number | null,
  language: string = 'javascript'
): StepContentData {
  switch (step) {
    case 1:
      return {
        title: "Step 1: Identify the Pattern",
        content: `
          <p>Based on the problem description, which algorithm pattern would be most efficient to solve this problem?</p>
        `,
        options: [
          "Binary Search",
          "Two Pointers",
          "Sliding Window",
          "Brute Force"
        ],
        explanation: selectedOptionNumber === 1 
          ? "Correct! Binary search is the most efficient way to search a sorted array in O(log N) time."
          : "For a sorted array with a lookup operation, Binary Search provides O(log N) time complexity instead of O(N).",
        hint: "Look at the array characteristics. Is it sorted? What's the optimal search strategy for sorted arrays?"
      };
    case 2:
      return {
        title: "Step 2: Choose the Template",
        content: `
          <p>Which Binary Search template would be most appropriate for this problem?</p>
        `,
        options: [
          "Template I: Basic Binary Search",
          "Template II: Binary Search with Pre-processing",
          "Template III: Binary Search with Post-processing",
          "Template IV: Binary Search on Answer"
        ],
        explanation: selectedOptionNumber === 1 
          ? "Correct! Template I is sufficient since we're searching for an exact value in a sorted array."
          : "The basic Binary Search template is perfect for finding exact matches in a sorted array.",
        hint: "Consider what you're searching for. Is it a direct match of a value or something more complex? Do you need to process the result after finding a potential match?"
      };
    case 3:
      const codeSamples = {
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
      };

      return {
        title: "Step 3: Implement Solution",
        content: `
          <p>Now, let's implement the Binary Search algorithm to solve this problem:</p>
        `,
        code: codeSamples[language] || codeSamples.javascript,
        codeSamples,
        explanation: "The implementation maintains two pointers, left and right, and narrows down the search space by half in each iteration.",
        hint: "Remember the key components of binary search: calculating the middle index, comparing with target, and updating search boundaries. Make sure to handle the base case when the target is not found."
      };
    case 4:
    default:
      return {
        title: "Step 4: Analyze Complexity",
        content: `
          <p>Let's analyze the time and space complexity of our solution:</p>
          <ul>
            <li><strong>Time Complexity:</strong> O(log n) - In each step, we reduce the search space by half.</li>
            <li><strong>Space Complexity:</strong> O(1) - We only use a constant amount of extra space.</li>
          </ul>
          <p>The Binary Search algorithm is optimal for this problem, as searching in a sorted array can be done in logarithmic time.</p>
        `,
        explanation: "This implementation achieves the optimal O(log N) time complexity required by the problem.",
        hint: "Think about how the input size affects the number of operations. For binary search, what happens to the search space in each iteration? And how much extra memory do we need to perform the algorithm?"
      };
  }
}
