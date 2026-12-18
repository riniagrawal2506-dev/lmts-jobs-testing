import { DsaTopicGroup } from '../types';

export const DSA_SHEET_DATA: DsaTopicGroup[] = [
  {
    id: 'arrays-hashing',
    title: '1. Arrays & Hashing',
    description: 'Frequency maps, prefix sums, Kadane’s algorithm, and in-place partitioning.',
    order: 1,
    problems: [
      {
        id: 'dsa-two-sum',
        topicId: 'arrays-hashing',
        title: 'Two Sum',
        difficulty: 'Easy',
        pattern: 'HashMap Lookup',
        companies: ['Google', 'Amazon', 'TCS', 'Goldman Sachs'],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        statement: 'Given an integer array nums and an integer target, return indices of the two numbers such that they add up to target.',
        intuition: 'Instead of scanning all pairs in O(N²), store visited numbers -> index in a hash map and check if (target - num) was already seen.',
        approachSteps: [
          'Initialize an empty hash map `seen = {}`.',
          'Iterate through index `i` and value `x` in `nums`.',
          'Check if `target - x` exists in `seen`. If yes, return `[seen[target - x], i]`.',
          'Otherwise store `seen[x] = i`.',
        ],
        code: {
          python: `def twoSum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i`,
          cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); ++i) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}`,
          javascript: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}`,
        },
      },
      {
        id: 'dsa-max-subarray',
        topicId: 'arrays-hashing',
        title: 'Maximum Subarray (Kadane’s Algorithm)',
        difficulty: 'Medium',
        pattern: 'Kadane / Greedy DP',
        companies: ['Microsoft', 'Amazon', 'Flipkart', 'Infosys'],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        statement: 'Find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.',
        intuition: 'If the running sum before index i becomes negative, carrying it forward only hurts future sums — reset it to start fresh at nums[i].',
        approachSteps: [
          'Initialize `curr = nums[0]` and `best = nums[0]`.',
          'For each `x` from index 1 to n-1: `curr = max(x, curr + x)`.',
          'Update `best = max(best, curr)`.',
          'Return `best`.',
        ],
        code: {
          python: `def maxSubArray(nums):
    curr = best = nums[0]
    for x in nums[1:]:
        curr = max(x, curr + x)
        best = max(best, curr)
    return best`,
          cpp: `int maxSubArray(vector<int>& nums) {
    int curr = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); ++i) {
        curr = max(nums[i], curr + nums[i]);
        best = max(best, curr);
    }
    return best;
}`,
          javascript: `function maxSubArray(nums) {
  let curr = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i]);
    best = Math.max(best, curr);
  }
  return best;
}`,
        },
      },
      {
        id: 'dsa-subarray-sum-k',
        topicId: 'arrays-hashing',
        title: 'Subarray Sum Equals K',
        difficulty: 'Medium',
        pattern: 'Prefix Sum + HashMap',
        companies: ['Google', 'Atlassian', 'Goldman Sachs'],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        statement: 'Return the total number of continuous subarrays whose sum equals k (array may contain negatives).',
        intuition: 'Subarray(i+1..j) has sum k iff prefix[j] - prefix[i] == k, i.e., prefix[i] == prefix[j] - k. Count past prefix sums in a HashMap.',
        approachSteps: [
          'Initialize `freq = {0: 1}` to count subarrays starting from index 0.',
          'Maintain running `prefix += x`.',
          'Add `freq.get(prefix - k, 0)` to answer.',
          'Increment `freq[prefix]`.',
        ],
        code: {
          python: `def subarraySum(nums, k):
    freq = {0: 1}
    prefix = ans = 0
    for x in nums:
        prefix += x
        ans += freq.get(prefix - k, 0)
        freq[prefix] = freq.get(prefix, 0) + 1
    return ans`,
          cpp: `int subarraySum(vector<int>& nums, int k) {
    unordered_map<int, int> freq{{0, 1}};
    int prefix = 0, ans = 0;
    for (int x : nums) {
        prefix += x;
        if (freq.count(prefix - k)) ans += freq[prefix - k];
        freq[prefix]++;
    }
    return ans;
}`,
          javascript: `function subarraySum(nums, k) {
  const freq = new Map([[0, 1]]);
  let prefix = 0, ans = 0;
  for (const x of nums) {
    prefix += x;
    ans += freq.get(prefix - k) ?? 0;
    freq.set(prefix, (freq.get(prefix) ?? 0) + 1);
  }
  return ans;
}`,
        },
      },
      {
        id: 'dsa-product-except-self',
        topicId: 'arrays-hashing',
        title: 'Product of Array Except Self',
        difficulty: 'Medium',
        pattern: 'Prefix & Suffix Pass',
        companies: ['Amazon', 'Microsoft', 'Atlassian'],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1) extra',
        statement: 'Return an array answer such that answer[i] equals the product of all elements except nums[i], without using division.',
        intuition: 'Each output cell is (product of elements to its left) * (product of elements to its right). Compute left products into output, then multiply right products backwards.',
        approachSteps: [
          'Initialize `res = [1] * n`.',
          'Left-to-right pass storing cumulative prefix product into `res[i]`.',
          'Right-to-left pass maintaining `rightProd` and multiplying `res[i] *= rightProd`.',
        ],
        code: {
          python: `def productExceptSelf(nums):
    n = len(nums)
    res = [1] * n
    left = 1
    for i in range(n):
        res[i] = left
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):
        res[i] *= right
        right *= nums[i]
    return res`,
          cpp: `vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> res(n, 1);
    int left = 1, right = 1;
    for (int i = 0; i < n; ++i) { res[i] = left; left *= nums[i]; }
    for (int i = n - 1; i >= 0; --i) { res[i] *= right; right *= nums[i]; }
    return res;
}`,
          javascript: `function productExceptSelf(nums) {
  const n = nums.length, res = new Array(n).fill(1);
  let left = 1, right = 1;
  for (let i = 0; i < n; i++) { res[i] = left; left *= nums[i]; }
  for (let i = n - 1; i >= 0; i--) { res[i] *= right; right *= nums[i]; }
  return res;
}`,
        },
      },
    ],
  },
  {
    id: 'two-pointers-window',
    title: '2. Two Pointers & Sliding Window',
    description: 'Converging pointers, partitioning, and fixed/variable window invariants.',
    order: 2,
    problems: [
      {
        id: 'dsa-3sum',
        topicId: 'two-pointers-window',
        title: '3Sum',
        difficulty: 'Medium',
        pattern: 'Sort + Two Pointers',
        companies: ['Amazon', 'Google', 'Microsoft', 'Flipkart'],
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(1) extra',
        statement: 'Find all unique triplets [a, b, c] in nums such that a + b + c == 0.',
        intuition: 'Sort the array, fix the first element nums[i] (skipping duplicates), and solve Two Sum on the remaining sorted suffix with left/right pointers.',
        approachSteps: [
          'Sort `nums` ascending.',
          'Loop `i` from 0 to n-3; skip if `i > 0 && nums[i] == nums[i-1]`.',
          'Set `l = i + 1, r = n - 1` and move `l`/`r` based on sum compared to 0, skipping duplicate values.',
        ],
        code: {
          python: `def threeSum(nums):
    nums.sort()
    res = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s < 0: l += 1
            elif s > 0: r -= 1
            else:
                res.append([nums[i], nums[l], nums[r]])
                l += 1; r -= 1
                while l < r and nums[l] == nums[l - 1]: l += 1
    return res`,
          cpp: `vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> res;
    for (int i = 0; i + 2 < (int)nums.size(); ++i) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = (int)nums.size() - 1;
        while (l < r) {
            int s = nums[i] + nums[l] + nums[r];
            if (s < 0) ++l;
            else if (s > 0) --r;
            else {
                res.push_back({nums[i], nums[l++], nums[r--]});
                while (l < r && nums[l] == nums[l - 1]) ++l;
            }
        }
    }
    return res;
}`,
          javascript: `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const s = nums[i] + nums[l] + nums[r];
      if (s < 0) l++;
      else if (s > 0) r--;
      else {
        res.push([nums[i], nums[l++], nums[r--]]);
        while (l < r && nums[l] === nums[l - 1]) l++;
      }
    }
  }
  return res;
}`,
        },
      },
      {
        id: 'dsa-longest-substring',
        topicId: 'two-pointers-window',
        title: 'Longest Substring Without Repeating Characters',
        difficulty: 'Medium',
        pattern: 'Sliding Window + Map',
        companies: ['Amazon', 'Microsoft', 'TCS', 'Goldman Sachs'],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(min(N, Σ))',
        statement: 'Given a string s, find the length of the longest substring without repeating characters.',
        intuition: 'Maintain a window [left, right] where all characters are unique. Whenever s[right] appeared at idx >= left, jump left directly to idx + 1.',
        approachSteps: [
          'Store `lastIndex[char]` as you scan `right` from 0 to n-1.',
          'If `s[right]` is in `lastIndex` and `lastIndex[s[right]] >= left`, set `left = lastIndex[s[right]] + 1`.',
          'Update `lastIndex[s[right]] = right` and `best = max(best, right - left + 1)`.',
        ],
        code: {
          python: `def lengthOfLongestSubstring(s):
    last = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best`,
          cpp: `int lengthOfLongestSubstring(string s) {
    vector<int> last(256, -1);
    int left = 0, best = 0;
    for (int r = 0; r < (int)s.size(); ++r) {
        if (last[s[r]] >= left) left = last[s[r]] + 1;
        last[s[r]] = r;
        best = max(best, r - left + 1);
    }
    return best;
}`,
          javascript: `function lengthOfLongestSubstring(s) {
  const last = new Map();
  let left = 0, best = 0;
  for (let r = 0; r < s.length; r++) {
    if ((last.get(s[r]) ?? -1) >= left) left = last.get(s[r]) + 1;
    last.set(s[r], r);
    best = Math.max(best, r - left + 1);
  }
  return best;
}`,
        },
      },
      {
        id: 'dsa-trapping-rain-water',
        topicId: 'two-pointers-window',
        title: 'Trapping Rain Water',
        difficulty: 'Hard',
        pattern: 'Two Pointers (L/R Max)',
        companies: ['Goldman Sachs', 'Amazon', 'Google', 'Flipkart'],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        statement: 'Given n non-negative integers representing an elevation map, compute how much water it can trap after raining.',
        intuition: 'Water at index i is min(maxLeft, maxRight) - height[i]. When leftMax <= rightMax, the bottleneck on the left side is guaranteed to be leftMax.',
        approachSteps: [
          'Keep pointers `l = 0, r = n - 1` and `leftMax = 0, rightMax = 0`.',
          'If `height[l] <= height[r]`, update `leftMax = max(leftMax, height[l])`, add `leftMax - height[l]`, increment `l`.',
          'Else update `rightMax` and add `rightMax - height[r]`, decrement `r`.',
        ],
        code: {
          python: `def trap(height):
    l, r = 0, len(height) - 1
    lmax = rmax = water = 0
    while l < r:
        if height[l] <= height[r]:
            lmax = max(lmax, height[l])
            water += lmax - height[l]
            l += 1
        else:
            rmax = max(rmax, height[r])
            water += rmax - height[r]
            r -= 1
    return water`,
          cpp: `int trap(vector<int>& h) {
    int l = 0, r = (int)h.size() - 1, lmax = 0, rmax = 0, water = 0;
    while (l < r) {
        if (h[l] <= h[r]) { lmax = max(lmax, h[l]); water += lmax - h[l++]; }
        else { rmax = max(rmax, h[r]); water += rmax - h[r--]; }
    }
    return water;
}`,
          javascript: `function trap(h) {
  let l = 0, r = h.length - 1, lmax = 0, rmax = 0, water = 0;
  while (l < r) {
    if (h[l] <= h[r]) { lmax = Math.max(lmax, h[l]); water += lmax - h[l++]; }
    else { rmax = Math.max(rmax, h[r]); water += rmax - h[r--]; }
  }
  return water;
}`,
        },
      },
    ],
  },
  {
    id: 'binary-search',
    title: '3. Binary Search & Search on Answer',
    description: 'Rotated arrays, boundary searches, and monotonic predicate optimization.',
    order: 3,
    problems: [
      {
        id: 'dsa-rotated-search',
        topicId: 'binary-search',
        title: 'Search in Rotated Sorted Array',
        difficulty: 'Medium',
        pattern: 'Modified Binary Search',
        companies: ['Microsoft', 'Amazon', 'Google'],
        timeComplexity: 'O(log N)',
        spaceComplexity: 'O(1)',
        statement: 'Search for target in a strictly increasing array rotated at an unknown pivot in O(log N) time.',
        intuition: 'At any mid index, at least one half (left..mid or mid..right) is strictly sorted. Check if target lies inside the sorted half to discard the other half.',
        approachSteps: [
          'Compare `nums[l] <= nums[mid]` to identify whether the left half is sorted.',
          'Check if target lies inside the sorted half’s bounds; narrow `[l, r]` accordingly.',
        ],
        code: {
          python: `def search(nums, target):
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = (l + r) // 2
        if nums[mid] == target:
            return mid
        if nums[l] <= nums[mid]:
            if nums[l] <= target < nums[mid]: r = mid - 1
            else: l = mid + 1
        else:
            if nums[mid] < target <= nums[r]: l = mid + 1
            else: r = mid - 1
    return -1`,
          cpp: `int search(vector<int>& nums, int target) {
    int l = 0, r = (int)nums.size() - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[l] <= nums[mid]) {
            if (nums[l] <= target && target < nums[mid]) r = mid - 1;
            else l = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[r]) l = mid + 1;
            else r = mid - 1;
        }
    }
    return -1;
}`,
          javascript: `function search(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const mid = (l + r) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[l] <= nums[mid]) {
      if (nums[l] <= target && target < nums[mid]) r = mid - 1;
      else l = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[r]) l = mid + 1;
      else r = mid - 1;
    }
  }
  return -1;
}`,
        },
      },
      {
        id: 'dsa-koko-bananas',
        topicId: 'binary-search',
        title: 'Koko Eating Bananas (Allocate / Min Capacity)',
        difficulty: 'Medium',
        pattern: 'Binary Search on Answer',
        companies: ['Google', 'Atlassian', 'Infosys SP'],
        timeComplexity: 'O(N log maxPile)',
        spaceComplexity: 'O(1)',
        statement: 'Find the minimum integer eating speed k such that Koko finishes all banana piles within h hours.',
        intuition: 'If speed k works, any speed > k also works (monotonic!). Binary search over speed range [1, max(piles)].',
        approachSteps: [
          'Set `lo = 1, hi = max(piles)`.',
          'For `mid`, compute hours needed = `sum(ceil(p / mid))`.',
          'If hours <= h, record `ans = mid` and search smaller speeds `hi = mid - 1`; else `lo = mid + 1`.',
        ],
        code: {
          python: `def minEatingSpeed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        hours = sum((p + mid - 1) // mid for p in piles)
        if hours <= h: hi = mid
        else: lo = mid + 1
    return lo`,
          cpp: `int minEatingSpeed(vector<int>& piles, int h) {
    int lo = 1, hi = *max_element(piles.begin(), piles.end());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long hours = 0;
        for (int p : piles) hours += (p + mid - 1) / mid;
        if (hours <= h) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
          javascript: `function minEatingSpeed(piles, h) {
  let lo = 1, hi = Math.max(...piles);
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    let hours = 0;
    for (const p of piles) hours += Math.ceil(p / mid);
    if (hours <= h) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
        },
      },
    ],
  },
  {
    id: 'linked-list-stack',
    title: '4. Linked Lists, Stacks & Queues',
    description: 'Fast/slow pointers, LRU Cache, monotonic stacks, and expression parsing.',
    order: 4,
    problems: [
      {
        id: 'dsa-reverse-ll',
        topicId: 'linked-list-stack',
        title: 'Reverse Linked List & Detect Cycle',
        difficulty: 'Easy',
        pattern: 'Pointer Rewiring',
        companies: ['Microsoft', 'TCS', 'Accenture', 'Amazon'],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        statement: 'Reverse a singly linked list in-place iteratively.',
        intuition: 'Maintain prev, curr, and next pointers to reverse each link one node at a time.',
        approachSteps: [
          'Initialize `prev = None, curr = head`.',
          'Save `nxt = curr.next`, point `curr.next = prev`, advance `prev = curr`, `curr = nxt`.',
        ],
        code: {
          python: `def reverseList(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
          cpp: `ListNode* reverseList(ListNode* head) {
    ListNode *prev = nullptr, *curr = head;
    while (curr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
          javascript: `function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const nxt = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nxt;
  }
  return prev;
}`,
        },
      },
      {
        id: 'dsa-valid-parentheses',
        topicId: 'linked-list-stack',
        title: 'Valid Parentheses',
        difficulty: 'Easy',
        pattern: 'Stack Matching',
        companies: ['Amazon', 'TCS', 'Goldman Sachs'],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        statement: 'Determine if a string containing (), {}, [] has every bracket opened and closed in valid order.',
        intuition: 'Push opening brackets onto a stack; on a closing bracket, check that the top of the stack matches its counterpart.',
        approachSteps: [
          'Map each closing bracket to its opening bracket.',
          'Push openers; for closers, verify stack is non-empty and top matches.',
          'Return True iff stack is empty at the end.',
        ],
        code: {
          python: `def isValid(s):
    pair = {')': '(', ']': '[', '}': '{'}
    st = []
    for ch in s:
        if ch in pair:
            if not st or st.pop() != pair[ch]:
                return False
        else:
            st.append(ch)
    return not st`,
          cpp: `bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else {
            if (st.empty()) return false;
            char top = st.top(); st.pop();
            if ((c == ')' && top != '(') || (c == ']' && top != '[') || (c == '}' && top != '{')) return false;
        }
    }
    return st.empty();
}`,
          javascript: `function isValid(s) {
  const pair = { ')': '(', ']': '[', '}': '{' };
  const st = [];
  for (const ch of s) {
    if (pair[ch]) {
      if (st.pop() !== pair[ch]) return false;
    } else st.push(ch);
  }
  return st.length === 0;
}`,
        },
      },
      {
        id: 'dsa-largest-rectangle',
        topicId: 'linked-list-stack',
        title: 'Largest Rectangle in Histogram',
        difficulty: 'Hard',
        pattern: 'Monotonic Increasing Stack',
        companies: ['Google', 'Amazon', 'Microsoft'],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        statement: 'Find the area of the largest rectangle in a histogram given bar heights.',
        intuition: 'A bar of height h can extend left and right until hitting a shorter bar. A monotonic increasing stack finds both boundaries in one O(N) pass.',
        approachSteps: [
          'Maintain a stack of increasing bar indices.',
          'Append a sentinel `0` height at the end to flush remaining bars.',
          'When current height < stack top height, pop `idx`, width = `i - stack[-1] - 1` (or `i` if empty).',
        ],
        code: {
          python: `def largestRectangleArea(heights):
    st = []
    best = 0
    for i, h in enumerate(heights + [0]):
        while st and heights[st[-1]] > h:
            height = heights[st.pop()]
            width = i if not st else i - st[-1] - 1
            best = max(best, height * width)
        st.append(i)
    return best`,
          cpp: `int largestRectangleArea(vector<int>& heights) {
    stack<int> st;
    int best = 0, n = heights.size();
    for (int i = 0; i <= n; ++i) {
        int h = (i == n) ? 0 : heights[i];
        while (!st.empty() && heights[st.top()] > h) {
            int height = heights[st.top()]; st.pop();
            int width = st.empty() ? i : i - st.top() - 1;
            best = max(best, height * width);
        }
        st.push(i);
    }
    return best;
}`,
          javascript: `function largestRectangleArea(heights) {
  const st = [];
  let best = 0;
  for (let i = 0; i <= heights.length; i++) {
    const h = i === heights.length ? 0 : heights[i];
    while (st.length && heights[st[st.length - 1]] > h) {
      const height = heights[st.pop()];
      const width = st.length ? i - st[st.length - 1] - 1 : i;
      best = Math.max(best, height * width);
    }
    st.push(i);
  }
  return best;
}`,
        },
      },
    ],
  },
  {
    id: 'trees-bst',
    title: '5. Trees & Binary Search Trees',
    description: 'DFS/BFS traversals, LCA, diameter, and BST validation.',
    order: 5,
    problems: [
      {
        id: 'dsa-level-order',
        topicId: 'trees-bst',
        title: 'Binary Tree Level Order Traversal',
        difficulty: 'Medium',
        pattern: 'BFS Queue',
        companies: ['Amazon', 'Microsoft', 'Flipkart'],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        statement: 'Return the level order traversal of a binary tree’s node values level by level.',
        intuition: 'Use a FIFO queue and snapshot len(queue) at the start of each level.',
        approachSteps: [
          'Push root into queue if non-null.',
          'While queue is non-empty, iterate `levelSize = len(queue)` times, popping nodes and pushing their children.',
        ],
        code: {
          python: `from collections import deque

def levelOrder(root):
    if not root: return []
    q, res = deque([root]), []
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        res.append(level)
    return res`,
          cpp: `vector<vector<int>> levelOrder(TreeNode* root) {
    if (!root) return {};
    queue<TreeNode*> q; q.push(root);
    vector<vector<int>> res;
    while (!q.empty()) {
        int sz = q.size();
        vector<int> level;
        while (sz--) {
            auto node = q.front(); q.pop();
            level.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        res.push_back(level);
    }
    return res;
}`,
          javascript: `function levelOrder(root) {
  if (!root) return [];
  const q = [root], res = [];
  while (q.length) {
    const sz = q.length, level = [];
    for (let i = 0; i < sz; i++) {
      const node = q.shift();
      level.push(node.val);
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
    }
    res.push(level);
  }
  return res;
}`,
        },
      },
      {
        id: 'dsa-lca-tree',
        topicId: 'trees-bst',
        title: 'Lowest Common Ancestor of a Binary Tree',
        difficulty: 'Medium',
        pattern: 'Post-order DFS',
        companies: ['Google', 'Microsoft', 'Amazon'],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(H)',
        statement: 'Find the lowest node in a binary tree that has both p and q as descendants.',
        intuition: 'If current node is p or q, return it. Otherwise recurse left & right; if both return non-null, current node is the LCA!',
        approachSteps: [
          'Base case: if `not root or root == p or root == q`: return `root`.',
          'Recurse `left = LCA(root.left)` and `right = LCA(root.right)`.',
          'If both `left` and `right` are non-null return `root`; else return `left or right`.',
        ],
        code: {
          python: `def lowestCommonAncestor(root, p, q):
    if not root or root == p or root == q:
        return root
    left = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)
    if left and right:
        return root
    return left or right`,
          cpp: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);
    if (left && right) return root;
    return left ? left : right;
}`,
          javascript: `function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left || right;
}`,
        },
      },
      {
        id: 'dsa-validate-bst',
        topicId: 'trees-bst',
        title: 'Validate Binary Search Tree',
        difficulty: 'Medium',
        pattern: 'Range Bounds DFS',
        companies: ['Amazon', 'Goldman Sachs', 'Infosys'],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(H)',
        statement: 'Verify whether a binary tree satisfies the strict BST invariant across entire subtrees.',
        intuition: 'Checking only node.left < node < node.right is insufficient! Pass valid (low, high) interval bounds down the recursion.',
        approachSteps: [
          'Helper `valid(node, low, high)` checks `low < node.val < high`.',
          'Recurse left with `(low, node.val)` and right with `(node.val, high)`.',
        ],
        code: {
          python: `def isValidBST(root, low=float('-inf'), high=float('inf')):
    if not root:
        return True
    if not (low < root.val < high):
        return False
    return isValidBST(root.left, low, root.val) and isValidBST(root.right, root.val, high)`,
          cpp: `bool valid(TreeNode* root, long low, long high) {
    if (!root) return true;
    if (root->val <= low || root->val >= high) return false;
    return valid(root->left, low, root->val) && valid(root->right, root->val, high);
}`,
          javascript: `function isValidBST(root, low = -Infinity, high = Infinity) {
  if (!root) return true;
  if (root.val <= low || root.val >= high) return false;
  return isValidBST(root.left, low, root.val) && isValidBST(root.right, root.val, high);
}`,
        },
      },
    ],
  },
  {
    id: 'heaps-backtracking',
    title: '6. Heaps & Backtracking',
    description: 'Top-K priority queues, subsets, permutations, and constraint search.',
    order: 6,
    problems: [
      {
        id: 'dsa-top-k-frequent',
        topicId: 'heaps-backtracking',
        title: 'Top K Frequent Elements',
        difficulty: 'Medium',
        pattern: 'Bucket Sort / Min-Heap',
        companies: ['Amazon', 'Atlassian', 'Google'],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        statement: 'Given an integer array nums and an integer k, return the k most frequent elements.',
        intuition: 'Frequencies are bounded by N. Count frequencies, place elements in buckets[freq], and iterate buckets from N down to 1.',
        approachSteps: [
          'Count frequency of each number.',
          'Create `buckets` of size `len(nums) + 1`.',
          'Collect elements from highest frequency bucket down until k elements are gathered.',
        ],
        code: {
          python: `from collections import Counter

def topKFrequent(nums, k):
    count = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    for num, freq in count.items():
        buckets[freq].append(num)
    res = []
    for f in range(len(buckets) - 1, 0, -1):
        for num in buckets[f]:
            res.append(num)
            if len(res) == k:
                return res`,
          cpp: `vector<int> topKFrequent(vector<int>& nums, int k) {
    unordered_map<int, int> cnt;
    for (int x : nums) cnt[x]++;
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    for (auto& [num, f] : cnt) {
        pq.push({f, num});
        if ((int)pq.size() > k) pq.pop();
    }
    vector<int> res;
    while (!pq.empty()) { res.push_back(pq.top().second); pq.pop(); }
    return res;
}`,
          javascript: `function topKFrequent(nums, k) {
  const cnt = new Map();
  for (const x of nums) cnt.set(x, (cnt.get(x) ?? 0) + 1);
  return [...cnt.entries()].sort((a, b) => b[1] - a[1]).slice(0, k).map(e => e[0]);
}`,
        },
      },
      {
        id: 'dsa-combination-sum',
        topicId: 'heaps-backtracking',
        title: 'Combination Sum',
        difficulty: 'Medium',
        pattern: 'Backtracking (Pick / Skip)',
        companies: ['Amazon', 'Adobe', 'Microsoft'],
        timeComplexity: 'O(2^(T/min))',
        spaceComplexity: 'O(T/min)',
        statement: 'Return all unique combinations of candidates where chosen numbers sum to target (same number may be chosen unlimited times).',
        intuition: 'Sort candidates for pruning. At index i, either pick candidates[i] (staying at index i) or move to i+1.',
        approachSteps: [
          'Sort `candidates`.',
          'DFS `(start, rem, path)`: if `rem == 0`, append copy of `path`.',
          'Loop `i` from `start` to n-1; break early if `candidates[i] > rem`.',
        ],
        code: {
          python: `def combinationSum(candidates, target):
    candidates.sort()
    res = []
    def dfs(start, rem, path):
        if rem == 0:
            res.append(path[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] > rem:
                break
            path.append(candidates[i])
            dfs(i, rem - candidates[i], path)
            path.pop()
    dfs(0, target, [])
    return res`,
          cpp: `void dfs(int start, int rem, vector<int>& c, vector<int>& path, vector<vector<int>>& res) {
    if (rem == 0) { res.push_back(path); return; }
    for (int i = start; i < (int)c.size() && c[i] <= rem; ++i) {
        path.push_back(c[i]);
        dfs(i, rem - c[i], c, path, res);
        path.pop_back();
    }
}`,
          javascript: `function combinationSum(candidates, target) {
  candidates.sort((a, b) => a - b);
  const res = [];
  function dfs(start, rem, path) {
    if (rem === 0) return res.push([...path]);
    for (let i = start; i < candidates.length && candidates[i] <= rem; i++) {
      path.push(candidates[i]);
      dfs(i, rem - candidates[i], path);
      path.pop();
    }
  }
  dfs(0, target, []);
  return res;
}`,
        },
      },
    ],
  },
  {
    id: 'graphs',
    title: '7. Graphs (BFS, DFS, Topo Sort, Shortest Path)',
    description: 'Grid traversal, cycle detection, Kahn’s topological sort, and Dijkstra.',
    order: 7,
    problems: [
      {
        id: 'dsa-rotten-oranges',
        topicId: 'graphs',
        title: 'Rotting Oranges',
        difficulty: 'Medium',
        pattern: 'Multi-Source BFS',
        companies: ['Amazon', 'Google', 'Flipkart'],
        timeComplexity: 'O(M × N)',
        spaceComplexity: 'O(M × N)',
        statement: 'Return minimum minutes until no fresh orange (1) remains adjacent to rotten oranges (2), or -1 if impossible.',
        intuition: 'All initially rotten oranges spread simultaneously — enqueue ALL of them at t=0 for a multi-source BFS.',
        approachSteps: [
          'Count `fresh` oranges and enqueue all `(r, c)` with value 2.',
          'Run level-by-level BFS; each layer increments `minutes` when at least one orange rots.',
          'Return `minutes` if `fresh == 0` else `-1`.',
        ],
        code: {
          python: `from collections import deque

def orangesRotting(grid):
    R, C = len(grid), len(grid[0])
    q = deque()
    fresh = 0
    for r in range(R):
        for c in range(C):
            if grid[r][c] == 2: q.append((r, c))
            elif grid[r][c] == 1: fresh += 1
    mins = 0
    while q and fresh > 0:
        for _ in range(len(q)):
            r, c = q.popleft()
            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    q.append((nr, nc))
        mins += 1
    return mins if fresh == 0 else -1`,
          cpp: `int orangesRotting(vector<vector<int>>& grid) {
    int R = grid.size(), C = grid[0].size(), fresh = 0, mins = 0;
    queue<pair<int,int>> q;
    for (int r = 0; r < R; ++r)
        for (int c = 0; c < C; ++c)
            if (grid[r][c] == 2) q.push({r, c});
            else if (grid[r][c] == 1) ++fresh;
    int dirs[4][2] = {{1,0},{-1,0},{0,1},{0,-1}};
    while (!q.empty() && fresh > 0) {
        int sz = q.size();
        while (sz--) {
            auto [r, c] = q.front(); q.pop();
            for (auto& d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2; --fresh; q.push({nr, nc});
                }
            }
        }
        ++mins;
    }
    return fresh == 0 ? mins : -1;
}`,
          javascript: `function orangesRotting(grid) {
  const R = grid.length, C = grid[0].length, q = [];
  let fresh = 0, mins = 0;
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++)
      if (grid[r][c] === 2) q.push([r, c]);
      else if (grid[r][c] === 1) fresh++;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  while (q.length && fresh > 0) {
    const sz = q.length;
    for (let i = 0; i < sz; i++) {
      const [r, c] = q.shift();
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 1) {
          grid[nr][nc] = 2; fresh--; q.push([nr, nc]);
        }
      }
    }
    mins++;
  }
  return fresh === 0 ? mins : -1;
}`,
        },
      },
      {
        id: 'dsa-course-schedule',
        topicId: 'graphs',
        title: 'Course Schedule II (Topological Order)',
        difficulty: 'Medium',
        pattern: 'Kahn’s Algorithm (BFS)',
        companies: ['Google', 'Amazon', 'Atlassian'],
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V + E)',
        statement: 'Given numCourses and prerequisite pairs [a, b] (take b before a), return a valid course order or [] if a cycle exists.',
        intuition: 'Build directed edges b -> a and track in-degree of each course. Greedily peel off 0-indegree nodes using a queue.',
        approachSteps: [
          'Build adjacency list `b -> a` and `indegree[a] += 1`.',
          'Enqueue all nodes with `indegree == 0`.',
          'Pop nodes, append to `order`, decrement neighbors’ indegree, and enqueue newly 0-indegree nodes.',
        ],
        code: {
          python: `from collections import deque

def findOrder(numCourses, prerequisites):
    adj = [[] for _ in range(numCourses)]
    indeg = [0] * numCourses
    for a, b in prerequisites:
        adj[b].append(a)
        indeg[a] += 1
    q = deque([i for i in range(numCourses) if indeg[i] == 0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == numCourses else []`,
          cpp: `vector<int> findOrder(int n, vector<vector<int>>& pre) {
    vector<vector<int>> adj(n);
    vector<int> indeg(n, 0), order;
    for (auto& p : pre) { adj[p[1]].push_back(p[0]); indeg[p[0]]++; }
    queue<int> q;
    for (int i = 0; i < n; ++i) if (indeg[i] == 0) q.push(i);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return (int)order.size() == n ? order : vector<int>{};
}`,
          javascript: `function findOrder(n, pre) {
  const adj = Array.from({ length: n }, () => []);
  const indeg = new Array(n).fill(0);
  for (const [a, b] of pre) { adj[b].push(a); indeg[a]++; }
  const q = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  const order = [];
  while (q.length) {
    const u = q.shift();
    order.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return order.length === n ? order : [];
}`,
        },
      },
    ],
  },
  {
    id: 'dynamic-programming',
    title: '8. Dynamic Programming',
    description: '1D/2D DP, Knapsack, Coin Change, LCS, and Longest Increasing Subsequence.',
    order: 8,
    problems: [
      {
        id: 'dsa-coin-change',
        topicId: 'dynamic-programming',
        title: 'Coin Change (Minimum Coins)',
        difficulty: 'Medium',
        pattern: 'Unbounded Knapsack DP',
        companies: ['Amazon', 'Goldman Sachs', 'Infosys SP'],
        timeComplexity: 'O(amount × len(coins))',
        spaceComplexity: 'O(amount)',
        statement: 'Return the fewest number of coins needed to make up amount, or -1 if impossible.',
        intuition: 'dp[a] = minimum coins to form amount a. Transition: dp[a] = min(dp[a], 1 + dp[a - coin]).',
        approachSteps: [
          'Initialize `dp = [amount + 1] * (amount + 1)` with `dp[0] = 0`.',
          'For each `a` from 1 to `amount`, try every `coin <= a` and minimize `1 + dp[a - coin]`.',
          'Return `dp[amount]` if `<= amount` else `-1`.',
        ],
        code: {
          python: `def coinChange(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], 1 + dp[a - c])
    return dp[amount] if dp[amount] <= amount else -1`,
          cpp: `int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; ++a)
        for (int c : coins)
            if (c <= a) dp[a] = min(dp[a], 1 + dp[a - c]);
    return dp[amount] > amount ? -1 : dp[amount];
}`,
          javascript: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(amount + 1);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++)
    for (const c of coins)
      if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
  return dp[amount] > amount ? -1 : dp[amount];
}`,
        },
      },
      {
        id: 'dsa-lis',
        topicId: 'dynamic-programming',
        title: 'Longest Increasing Subsequence (O(N log N))',
        difficulty: 'Medium',
        pattern: 'Patience Sorting + Binary Search',
        companies: ['Google', 'Microsoft', 'Infosys SP'],
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
        statement: 'Return the length of the longest strictly increasing subsequence in nums.',
        intuition: 'Maintain `tails[k]` = smallest possible tail element of an increasing subsequence of length k+1. Replace via binary search (lower_bound).',
        approachSteps: [
          'Initialize `tails = []`.',
          'For each `x` in `nums`, find first index `idx` where `tails[idx] >= x` using binary search.',
          'If `idx == len(tails)`, append `x`; else set `tails[idx] = x`.',
        ],
        code: {
          python: `from bisect import bisect_left

def lengthOfLIS(nums):
    tails = []
    for x in nums:
        idx = bisect_left(tails, x)
        if idx == len(tails): tails.append(x)
        else: tails[idx] = x
    return len(tails)`,
          cpp: `int lengthOfLIS(vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}`,
          javascript: `function lengthOfLIS(nums) {
  const tails = [];
  for (const x of nums) {
    let l = 0, r = tails.length;
    while (l < r) {
      const m = (l + r) >> 1;
      if (tails[m] < x) l = m + 1;
      else r = m;
    }
    tails[l] = x;
  }
  return tails.length;
}`,
        },
      },
      {
        id: 'dsa-edit-distance',
        topicId: 'dynamic-programming',
        title: 'Edit Distance',
        difficulty: 'Hard',
        pattern: '2D String DP',
        companies: ['Google', 'Goldman Sachs', 'Amazon'],
        timeComplexity: 'O(M × N)',
        spaceComplexity: 'O(M × N)',
        statement: 'Return minimum insert, delete, or replace operations required to convert word1 to word2.',
        intuition: 'Compare prefixes word1[:i] and word2[:j]. Matching characters cost 0; mismatches take 1 + min(delete, insert, replace).',
        approachSteps: [
          'Base cases: `dp[i][0] = i`, `dp[0][j] = j`.',
          'If `word1[i-1] == word2[j-1]`: `dp[i][j] = dp[i-1][j-1]`.',
          'Else `1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])`.',
        ],
        code: {
          python: `def minDistance(w1, w2):
    m, n = len(w1), len(w2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i
    for j in range(n + 1): dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if w1[i - 1] == w2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]`,
          cpp: `int minDistance(string w1, string w2) {
    int m = w1.size(), n = w2.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1));
    for (int i = 0; i <= m; ++i) dp[i][0] = i;
    for (int j = 0; j <= n; ++j) dp[0][j] = j;
    for (int i = 1; i <= m; ++i)
        for (int j = 1; j <= n; ++j)
            dp[i][j] = (w1[i-1] == w2[j-1]) ? dp[i-1][j-1] : 1 + min({dp[i-1][j], dp[i][j-1], dp[i-1][j-1]});
    return dp[m][n];
}`,
          javascript: `function minDistance(w1, w2) {
  const m = w1.length, n = w2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = w1[i-1] === w2[j-1]
        ? dp[i-1][j-1]
        : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
  return dp[m][n];
}`,
        },
      },
    ],
  },
];
