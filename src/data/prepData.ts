import { PrepTopic, PracticeQuestion } from '../types';

export const PREP_TOPICS: PrepTopic[] = [
  // APTITUDE
  {
    id: 'apt-quant-percent',
    category: 'Aptitude',
    title: 'Percentages, Profit & Loss & Ratios',
    subtitle: 'High-frequency quantitative shortcuts, successive changes, and markup formulas',
    readTime: '7 min read',
    difficulty: 'Beginner',
    tags: ['Quantitative', 'TCS NQT', 'Accenture', 'Shortcuts'],
    sections: [
      {
        heading: 'Core Fraction-to-Percentage Equivalents',
        content:
          'Converting percentages to fractions cuts calculation time by 60% in placement aptitude tests. Memorize the base fractions up to 1/16.',
        bullets: [
          '1/2 = 50% | 1/3 = 33.33% | 1/4 = 25% | 1/5 = 20%',
          '1/6 = 16.67% | 1/7 = 14.28% | 1/8 = 12.5% | 1/9 = 11.11%',
          '1/11 = 9.09% | 1/12 = 8.33% | 1/15 = 6.67% | 1/16 = 6.25%',
        ],
        formulaOrKey: 'Successive % change of a% and b%: Net Change = a + b + (a * b) / 100',
      },
      {
        heading: 'Profit, Loss & Discount Formulas',
        content:
          'Always compute Profit/Loss % on Cost Price (CP), and Discount % on Marked Price (MP) unless explicitly stated otherwise.',
        bullets: [
          'SP = CP * (100 + Profit%) / 100 = MP * (100 - Discount%) / 100',
          'False Weight Profit % = [Error / (True Weight - Error)] * 100',
          'If two items are sold at the same SP, one at +x% profit and one at -x% loss, overall result is ALWAYS a loss of (x² / 100)%.',
        ],
        formulaOrKey: 'CP / MP = (100 - Discount%) / (100 + Profit%)',
      },
    ],
  },
  {
    id: 'apt-time-work-speed',
    category: 'Aptitude',
    title: 'Time & Work, Pipes & Time-Speed-Distance',
    subtitle: 'LCM efficiency method, relative speed, trains, and boats & streams',
    readTime: '8 min read',
    difficulty: 'Intermediate',
    tags: ['Quantitative', 'LCM Method', 'Relative Speed'],
    sections: [
      {
        heading: 'The LCM Efficiency Method (Avoid Fractions)',
        content:
          'Instead of 1/A + 1/B fractions, assume Total Work = LCM of given days. Efficiency = Total Work / Days.',
        bullets: [
          'Example: A takes 12 days, B takes 18 days. Assume Total Work = LCM(12, 18) = 36 units.',
          'Efficiency of A = 3 units/day, B = 2 units/day. Together = 5 units/day -> 36/5 = 7.2 days.',
          'Chain Rule: (M1 * D1 * H1) / W1 = (M2 * D2 * H2) / W2.',
        ],
        formulaOrKey: 'Work = Efficiency × Time | Efficiency ∝ 1 / Time',
      },
      {
        heading: 'Relative Speed, Trains & Boats',
        content:
          'Always harmonize units first: multiply km/h by 5/18 to get m/s, and multiply m/s by 18/5 to get km/h.',
        bullets: [
          'Opposite direction relative speed = u + v; Same direction = |u - v|.',
          'Average Speed for equal distances at speeds x and y = (2xy) / (x + y).',
          'Boats: Downstream = B + S, Upstream = B - S; Boat Speed = (D + U)/2, Stream = (D - U)/2.',
        ],
      },
    ],
  },
  {
    id: 'apt-perm-prob',
    category: 'Aptitude',
    title: 'Permutations, Combinations & Probability',
    subtitle: 'Counting principles, circular arrangements, Bayes theorem, and expected value',
    readTime: '9 min read',
    difficulty: 'Intermediate',
    tags: ['Goldman Sachs', 'Infosys', 'Probability', 'P&C'],
    sections: [
      {
        heading: 'Selection vs Arrangement',
        content:
          'Use Combinations (nCr) when only choosing a group; use Permutations (nPr) when order matters.',
        bullets: [
          'nCr = n! / (r! * (n - r)!) and nCr = nC(n-r)',
          'Circular permutations of n distinct items = (n - 1)! (divide by 2 for necklaces/garlands).',
          'Number of non-negative integer solutions to x1 + x2 + ... + xr = n is (n + r - 1)C(r - 1).',
        ],
        formulaOrKey: 'P(A ∪ B) = P(A) + P(B) - P(A ∩ B) | P(A|B) = P(A ∩ B) / P(B)',
      },
      {
        heading: 'Complement Trick & Dice/Coin Shortcuts',
        content:
          'Whenever a question asks for "at least one", compute 1 - P(none). It reduces multi-case sums to a single term.',
        bullets: [
          'Total outcomes for n dice = 6^n; for n coins = 2^n.',
          'Expected Value E[X] = Σ x_i * P(X = x_i). Linearity of expectation holds even for dependent variables!',
        ],
      },
    ],
  },
  {
    id: 'apt-logical-verbal',
    category: 'Aptitude',
    title: 'Logical Reasoning & Verbal Essentials',
    subtitle: 'Syllogisms via Venn diagrams, blood relations, seating & grammar rules',
    readTime: '6 min read',
    difficulty: 'Beginner',
    tags: ['Reasoning', 'Verbal', 'Syllogisms'],
    sections: [
      {
        heading: 'Syllogisms & Seating Arrangement Rules',
        content:
          'Draw minimal overlapping Venn diagrams for definite conclusions, and check alternative diagrams before rejecting "Possibility" statements.',
        bullets: [
          'Either-Or rule: Complementary pair (Some + No, or All + Some not) with identical subject & predicate where neither is individually certain.',
          'In circular seating facing center: Left = Clockwise, Right = Anti-clockwise.',
          'For Blood Relations, represent generations vertically and siblings horizontally with +/- for gender.',
        ],
      },
      {
        heading: 'High-Yield Verbal Error Spotting Checks',
        content: 'Most placement grammar questions test 5 recurring patterns:',
        bullets: [
          'Subject-Verb Agreement with collective nouns and "Neither/Nor, Either/Or" (verb agrees with nearer subject).',
          'Conditional tenses: "If I had known, I would have..." (Past Perfect + would have + V3).',
          'Preposition pairs: Prefer...to, Comprise (no "of" in active voice), Discuss (no "about").',
        ],
      },
    ],
  },

  // DSA NOTES
  {
    id: 'dsa-complexity-patterns',
    category: 'DSA',
    title: 'Time Complexity & Constraints-to-Algorithm Mapping',
    subtitle: 'How to deduce the intended Big-O complexity directly from N constraints',
    readTime: '6 min read',
    difficulty: 'Beginner',
    tags: ['Big-O', 'Constraints', 'Patterns'],
    sections: [
      {
        heading: '10^8 Operations Rule of Thumb',
        content:
          'Online judges execute roughly 10^8 simple operations per second. Use the input size N to immediately rule out slow approaches.',
        bullets: [
          'N <= 20: Backtracking / Bitmask DP — O(2^N) or O(N * 2^N)',
          'N <= 500: Floyd-Warshall / 3D DP / Interval DP — O(N^3)',
          'N <= 5,000: Nested Loops / 2D DP — O(N^2)',
          'N <= 10^5: Sorting, Heap, Binary Search, Segment Tree, Two Pointers — O(N log N) or O(N)',
          'N >= 10^9: Binary Search on Answer, Math, Matrix Exponentiation — O(log N) or O(1)',
        ],
      },
      {
        heading: 'Master Template: Sliding Window (Variable Size)',
        content: 'Use variable sliding window whenever you seek the longest/shortest contiguous subarray satisfying a monotonic condition.',
        codeSnippet: {
          language: 'python',
          code: `def longest_valid_window(nums, k):
    left = 0
    curr_sum = 0
    best = 0
    for right, val in enumerate(nums):
        curr_sum += val
        while curr_sum > k:
            curr_sum -= nums[left]
            left += 1
        best = max(best, right - left + 1)
    return best`,
        },
      },
    ],
  },
  {
    id: 'dsa-trees-graphs',
    category: 'DSA',
    title: 'Trees, BFS/DFS, Dijkstra & Topological Sort',
    subtitle: 'Essential traversal templates, cycle detection, and shortest path patterns',
    readTime: '10 min read',
    difficulty: 'Intermediate',
    tags: ['Graphs', 'Trees', 'BFS', 'Dijkstra'],
    sections: [
      {
        heading: 'When to Use BFS vs DFS vs Dijkstra',
        content: 'Choosing the right graph traversal avoids TLE and unnecessary complexity.',
        bullets: [
          'Unweighted Shortest Path / Multi-source spreading (Rotten Oranges): BFS with Queue.',
          'Connected components, Cycle detection, Path enumeration: DFS.',
          'Weighted graph with non-negative weights: Dijkstra using Min-Heap O((V + E) log V).',
          'Task scheduling / Course prerequisites (DAG): Kahn’s Algorithm (BFS with in-degrees).',
        ],
      },
      {
        heading: 'Kahn’s Topological Sort Template',
        content: 'If the output list size is less than V, the directed graph contains a cycle.',
        codeSnippet: {
          language: 'python',
          code: `from collections import deque

def topo_sort(n, edges):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    q = deque([i for i in range(n) if indeg[i] == 0])
    order = []
    while q:
        node = q.popleft()
        order.append(node)
        for nei in adj[node]:
            indeg[nei] -= 1
            if indeg[nei] == 0:
                q.append(nei)
    return order if len(order) == n else []`,
        },
      },
    ],
  },
  {
    id: 'dsa-dp-blueprint',
    category: 'DSA',
    title: 'Dynamic Programming Blueprint (Memo -> Tabulation)',
    subtitle: 'Identify states, transitions, and space optimization across 5 core DP families',
    readTime: '11 min read',
    difficulty: 'Advanced',
    tags: ['DP', 'Memoization', 'Knapsack', 'LCS'],
    sections: [
      {
        heading: 'The 4-Step DP Framework',
        content: 'Every DP problem breaks down cleanly when you define state and recurrence before coding.',
        bullets: [
          '1. Define State: What uniquely identifies a subproblem? (e.g., dp[i][w] = max value using first i items with capacity w).',
          '2. Base Cases: Empty prefix, index out of bounds, capacity 0.',
          '3. Transition: Pick vs Skip (Knapsack), Match vs Mismatch (LCS/Edit Distance), Partition at k (MCM).',
          '4. Space Optimization: If dp[i] only depends on dp[i-1], collapse 2D array to 1D!',
        ],
        formulaOrKey: '0/1 Knapsack 1D loop runs backwards (W -> wt[i]); Unbounded Knapsack runs forwards (wt[i] -> W).',
      },
    ],
  },

  // TECHNICAL CS FUNDAMENTALS
  {
    id: 'tech-os-concurrency',
    category: 'Technical',
    title: 'Operating Systems: Processes, Deadlocks & Virtual Memory',
    subtitle: 'Scheduling, Semaphores, Mutex vs Semaphore, Paging, and Thrashing',
    readTime: '9 min read',
    difficulty: 'Intermediate',
    tags: ['OS', 'Concurrency', 'Deadlocks', 'Memory'],
    sections: [
      {
        heading: 'Process vs Thread & Context Switching',
        content:
          'A process is an isolated execution unit with its own address space; threads share the heap, code, and open files within a process while keeping separate stacks and registers.',
        bullets: [
          'Thread context switches are much faster because the page table / TLB does not need to be flushed.',
          'Mutex = locking ownership mechanism (only the thread that locked it unlocks it).',
          'Semaphore = signaling mechanism with an integer counter (wait/signal) usable across threads/processes.',
        ],
      },
      {
        heading: '4 Coffman Conditions for Deadlock',
        content: 'Deadlock occurs ONLY when all four conditions hold simultaneously:',
        bullets: [
          '1. Mutual Exclusion: At least one resource is held in non-shareable mode.',
          '2. Hold and Wait: Process holds at least one resource while waiting for others.',
          '3. No Preemption: Resources cannot be forcibly taken away.',
          '4. Circular Wait: Closed chain of processes waiting for each other.',
        ],
        formulaOrKey: 'Break any ONE condition (e.g., lock ordering breaks Circular Wait) to prevent deadlocks.',
      },
    ],
  },
  {
    id: 'tech-dbms-sql',
    category: 'Technical',
    title: 'DBMS, ACID Properties, Indexing & Normalization',
    subtitle: 'B+ Trees, Isolation Levels, 1NF to BCNF, and SQL Query Optimization',
    readTime: '9 min read',
    difficulty: 'Intermediate',
    tags: ['DBMS', 'SQL', 'ACID', 'B+ Trees'],
    sections: [
      {
        heading: 'ACID Properties & Isolation Levels',
        content: 'Relational databases preserve data integrity under concurrent transactions using ACID guarantees.',
        bullets: [
          'Atomicity: All-or-nothing execution (via Undo logs).',
          'Consistency: Database moves from one valid constraint-satisfying state to another.',
          'Isolation: Concurrent transactions do not corrupt each other (Read Uncommitted -> Read Committed -> Repeatable Read -> Serializable).',
          'Durability: Committed data survives crashes (via Write-Ahead Logging / Redo logs).',
        ],
      },
      {
        heading: 'Normalization Quick Guide & Essential SQL',
        content: 'Normalization removes insertion, update, and deletion anomalies.',
        bullets: [
          '1NF: Atomic column values, no repeating groups.',
          '2NF: 1NF + No partial dependency on part of a composite primary key.',
          '3NF: 2NF + No transitive dependency (non-key -> non-key).',
          'BCNF: For every functional dependency X -> Y, X must be a super key.',
        ],
        codeSnippet: {
          language: 'sql',
          code: `-- Find the 2nd highest salary per department using DENSE_RANK
SELECT dept_id, emp_name, salary
FROM (
  SELECT dept_id, emp_name, salary,
         DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk
  FROM employees
) t
WHERE rnk = 2;`,
        },
      },
    ],
  },
  {
    id: 'tech-cn-oop',
    category: 'Technical',
    title: 'Computer Networks & OOP / System Design Basics',
    subtitle: 'HTTP/HTTPS TLS handshake, TCP vs UDP, SOLID principles & Caching',
    readTime: '8 min read',
    difficulty: 'Intermediate',
    tags: ['Networking', 'HTTP', 'OOP', 'SOLID'],
    sections: [
      {
        heading: 'What Happens When You Type a URL in the Browser?',
        content: 'A classic interview favorite testing end-to-end networking knowledge:',
        bullets: [
          '1. DNS Lookup (Browser cache -> OS -> Resolver -> Root -> TLD -> Authoritative DNS) resolves domain to IP.',
          '2. TCP 3-Way Handshake (SYN -> SYN-ACK -> ACK) establishes reliable connection.',
          '3. TLS Handshake exchanges certificates & negotiates symmetric session keys for HTTPS.',
          '4. HTTP Request/Response transfers HTML/JSON; Browser parses DOM/CSSOM and renders pixels.',
        ],
      },
      {
        heading: 'SOLID Principles in 5 Lines',
        content: 'Clean Object-Oriented Design principles frequently checked in LLD rounds:',
        bullets: [
          'S - Single Responsibility: One class, one reason to change.',
          'O - Open/Closed: Open for extension, closed for modification.',
          'L - Liskov Substitution: Subtypes must be safely substitutable for base types.',
          'I - Interface Segregation: Prefer small focused interfaces over fat ones.',
          'D - Dependency Inversion: Depend on abstractions, not concrete implementations.',
        ],
      },
    ],
  },

  // HR & BEHAVIORAL
  {
    id: 'hr-star-framework',
    category: 'HR',
    title: 'Mastering Behavioral Rounds with STAR + Impact',
    subtitle: 'Structure compelling stories for Leadership, Conflict, Failure & Ownership',
    readTime: '6 min read',
    difficulty: 'Beginner',
    tags: ['STAR Method', 'Behavioral', 'Amazon LP'],
    sections: [
      {
        heading: 'The STAR-L Blueprint',
        content: 'Keep behavioral answers to 90-120 seconds, spending 60% of the time on Actions and quantifiable Results.',
        bullets: [
          'Situation (15%): Brief context — team size, project stakes, deadline.',
          'Task (15%): What YOU specifically owned or needed to solve.',
          'Action (45%): Concrete engineering/interpersonal steps YOU took ("I" not just "we").',
          'Result + Learning (25%): Measurable outcome (latency reduced by 35%, zero downtime) + takeaway.',
        ],
        formulaOrKey: 'Build a Story Bank of 5 versatile projects/experiences before interview week.',
      },
    ],
  },
  {
    id: 'hr-classic-questions',
    category: 'HR',
    title: 'Top HR Questions, Weaknesses & Salary Negotiation',
    subtitle: 'High-signal answers for "Tell me about yourself", "Why us?", and CTC talks',
    readTime: '7 min read',
    difficulty: 'Beginner',
    tags: ['HR Interview', 'Negotiation', 'Self-Intro'],
    sections: [
      {
        heading: '"Tell Me About Yourself" (Present -> Past -> Future)',
        content: 'Avoid reading your resume chronologically from 10th grade. Use a crisp 60-second pitch:',
        bullets: [
          'Present: Your current degree/role and core technical focus.',
          'Past: 1-2 standout projects or internships with measurable impact.',
          'Future: Why this specific role and company align with your trajectory.',
        ],
      },
      {
        heading: 'Smart Ways to Discuss Weaknesses & Compensation',
        content: 'Show self-awareness and active remediation rather than fake clichés like "I work too hard."',
        bullets: [
          'Real Weakness Format: Genuine skill gap (e.g., over-engineering early prototypes) + concrete habit you built to fix it (time-boxing MVPs).',
          'Salary Negotiation: Anchor around market data & total value; ask about total comp components (Base, Joining Bonus, Equity/RSUs, Variable) politely.',
        ],
      },
    ],
  },
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  // Aptitude Qs
  {
    id: 'pq-apt-1',
    category: 'Aptitude',
    topicId: 'apt-quant-percent',
    difficulty: 'Easy',
    question:
      'A shopkeeper marks an article 40% above its Cost Price and gives a 25% discount on the Marked Price. What is his net profit or loss percentage?',
    options: ['5% Profit', '15% Profit', '5% Loss', '10% Profit'],
    correctIndex: 0,
    hint: 'Use the successive change formula: a + b + (ab)/100 with a = +40 and b = -25.',
    explanation:
      'Let CP = 100. MP = 140. Discount = 25% of 140 = 35. SP = 140 - 35 = 105. Net Profit = 5%. Using formula: 40 - 25 + (40 * -25)/100 = 15 - 10 = +5%.',
  },
  {
    id: 'pq-apt-2',
    category: 'Aptitude',
    topicId: 'apt-time-work-speed',
    difficulty: 'Medium',
    question:
      'Pipe A can fill a tank in 12 hours, Pipe B in 15 hours, and Pipe C can empty the full tank in 20 hours. If all three are opened together, in how many hours will the tank be full?',
    options: ['8 hours', '10 hours', '12 hours', '15 hours'],
    correctIndex: 1,
    hint: 'Assume Tank Capacity = LCM(12, 15, 20) = 60 liters.',
    explanation:
      'Capacity = 60 L. Efficiency of A = +5 L/hr, B = +4 L/hr, C = -3 L/hr. Combined rate = 5 + 4 - 3 = 6 L/hr. Time = 60 / 6 = 10 hours.',
  },
  {
    id: 'pq-apt-3',
    category: 'Aptitude',
    topicId: 'apt-perm-prob',
    difficulty: 'Medium',
    question:
      'Two fair six-sided dice are rolled simultaneously. What is the probability that the sum of the numbers is at least 10?',
    options: ['1/6', '1/9', '5/36', '1/4'],
    correctIndex: 0,
    hint: 'List pairs (a, b) with a + b >= 10: sums 10, 11, and 12.',
    explanation:
      'Favorable pairs: Sum 10 -> (4,6),(5,5),(6,4) [3]; Sum 11 -> (5,6),(6,5) [2]; Sum 12 -> (6,6) [1]. Total = 6 out of 36 outcomes -> 6/36 = 1/6.',
  },
  {
    id: 'pq-apt-4',
    category: 'Aptitude',
    topicId: 'apt-logical-verbal',
    difficulty: 'Easy',
    question:
      'Statements: All engineers are problem-solvers. Some problem-solvers are artists. Conclusions: I. Some engineers are artists. II. Some problem-solvers are engineers.',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both I and II follow',
      'Neither I nor II follows',
    ],
    correctIndex: 1,
    explanation:
      'Since All engineers are problem-solvers, the converse "Some problem-solvers are engineers" is definitely true (Conclusion II). Artists may overlap only with non-engineer problem-solvers, so Conclusion I is not definite.',
  },
  {
    id: 'pq-apt-5',
    category: 'Aptitude',
    topicId: 'apt-time-work-speed',
    difficulty: 'Medium',
    question:
      'A train 180 meters long crosses a pole in 9 seconds. How long will it take to cross a platform 220 meters long at the same speed?',
    options: ['15 seconds', '18 seconds', '20 seconds', '22 seconds'],
    correctIndex: 2,
    explanation:
      'Speed = 180 / 9 = 20 m/s. Total distance to cross platform = 180 + 220 = 400 m. Time = 400 / 20 = 20 seconds.',
  },

  // DSA Qs
  {
    id: 'pq-dsa-1',
    category: 'DSA',
    topicId: 'dsa-complexity-patterns',
    difficulty: 'Easy',
    question: 'What is the worst-case time complexity of searching for an element in a balanced Binary Search Tree (AVL / Red-Black Tree) of N nodes?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    correctIndex: 1,
    explanation: 'Self-balancing BSTs guarantee height h = O(log N), so search, insertion, and deletion run in O(log N) worst-case time.',
  },
  {
    id: 'pq-dsa-2',
    category: 'DSA',
    topicId: 'dsa-trees-graphs',
    difficulty: 'Medium',
    question: 'Which algorithm finds the shortest paths in a directed graph that has negative edge weights (and detects negative cycles)?',
    options: ['Dijkstra’s Algorithm', 'Kruskal’s Algorithm', 'Bellman-Ford Algorithm', 'Prim’s Algorithm'],
    correctIndex: 2,
    explanation:
      'Dijkstra fails on negative edges because greedy relaxation assumes path cost never decreases. Bellman-Ford relaxes all E edges V-1 times in O(V * E) and detects negative cycles on the V-th pass.',
  },
  {
    id: 'pq-dsa-3',
    category: 'DSA',
    topicId: 'dsa-dp-blueprint',
    difficulty: 'Medium',
    question: 'What does the following recurrence compute? dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) when s1[i] != s2[j]',
    options: [
      'Longest Common Subsequence',
      'Levenshtein Edit Distance',
      'Longest Palindromic Substring',
      'Matrix Chain Multiplication',
    ],
    correctIndex: 1,
    explanation:
      'The three transitions represent Delete (i-1, j), Insert (i, j-1), and Replace (i-1, j-1) — the exact definition of Edit Distance.',
  },
  {
    id: 'pq-dsa-4',
    category: 'DSA',
    topicId: 'dsa-complexity-patterns',
    difficulty: 'Hard',
    question: 'An algorithm runs T(n) = 2T(n/2) + n log n. By Master Theorem / recursion tree, what is its tight asymptotic complexity?',
    options: ['O(n log n)', 'O(n log² n)', 'O(n²)', 'O(n^(1.5))'],
    correctIndex: 1,
    explanation:
      'At each of the log n levels of the recursion tree, the total work sums to n log n (actually Σ n log(n/2^k)). Across log n levels, total work is Θ(n log² n).',
  },

  // Technical Qs
  {
    id: 'pq-tech-1',
    category: 'Technical',
    topicId: 'tech-os-concurrency',
    difficulty: 'Medium',
    question: 'Which of the following is NOT shared across threads belonging to the same process?',
    options: ['Heap memory', 'Global variables', 'Register set and Call Stack', 'Open file descriptors'],
    correctIndex: 2,
    explanation:
      'Each thread maintains its own Program Counter, CPU registers, and Call Stack for independent execution, while sharing heap, code, data segments, and file descriptors.',
  },
  {
    id: 'pq-tech-2',
    category: 'Technical',
    topicId: 'tech-dbms-sql',
    difficulty: 'Easy',
    question: 'Which SQL command removes all rows from a table quickly without logging individual row deletions and cannot usually be rolled back in standard DDL semantics?',
    options: ['DELETE', 'TRUNCATE', 'DROP', 'REMOVE'],
    correctIndex: 1,
    explanation:
      'TRUNCATE is a DDL command that deallocates data pages while keeping the table schema intact. DELETE is DML and logs every deleted row; DROP deletes the schema itself.',
  },
  {
    id: 'pq-tech-3',
    category: 'Technical',
    topicId: 'tech-dbms-sql',
    difficulty: 'Medium',
    question: 'Why do relational database engines use B+ Trees instead of Binary Search Trees or standard B-Trees for disk-backed indexes?',
    options: [
      'B+ Trees require zero disk reads',
      'B+ Trees have high branching factor (fewer disk I/Os) and linked leaf nodes for fast range queries',
      'B+ Trees only work for hash equality lookups',
      'B+ Trees avoid sorting keys altogether',
    ],
    correctIndex: 1,
    explanation:
      'Internal nodes in a B+ Tree store only keys (no row data), maximizing fan-out and keeping tree height tiny (3-4 levels for millions of rows). Linked leaves make range scans (`BETWEEN`, `>`) sequential and fast.',
  },
  {
    id: 'pq-tech-4',
    category: 'Technical',
    topicId: 'tech-cn-oop',
    difficulty: 'Medium',
    question: 'Which HTTP status code is most appropriate when a client sends valid JSON syntax, but fails business validation (e.g., invalid email or insufficient balance), or when rate limited?',
    options: [
      '404 Not Found / 500 Internal Server Error',
      '422 Unprocessable Entity (or 400) / 429 Too Many Requests',
      '301 Moved Permanently / 403 Forbidden',
      '204 No Content / 502 Bad Gateway',
    ],
    correctIndex: 1,
    explanation:
      '400/422 indicate client-side validation errors, while 429 specifically signals Rate Limiting (often paired with a Retry-After header).',
  },

  // HR Qs
  {
    id: 'pq-hr-1',
    category: 'HR',
    topicId: 'hr-star-framework',
    difficulty: 'Easy',
    question: 'When asked "Tell me about a time you disagreed with a teammate or manager", what is the strongest approach?',
    options: [
      'Say you never disagree and always obey leadership',
      'Explain how you listened to their perspective, used objective data/benchmarks to compare options, and committed to the final team decision',
      'Blame the teammate for slowing down the sprint',
      'Keep the answer abstract without naming any real project',
    ],
    correctIndex: 1,
    explanation:
      'Interviewers look for "Disagree and Commit" maturity: backing opinions with data, respecting others, and executing cleanly once a decision is made.',
  },
  {
    id: 'pq-hr-2',
    category: 'HR',
    topicId: 'hr-classic-questions',
    difficulty: 'Easy',
    question: 'In a behavioral STAR answer, where should you spend the largest share of your speaking time?',
    options: [
      'Background context of the company/college (Situation)',
      'Listing every teammate’s role',
      'Concrete actions YOU took and measurable outcomes (Action & Result)',
      'Apologizing for things that went wrong',
    ],
    correctIndex: 2,
    explanation:
      'Interviewers evaluate your individual ownership and impact. Keep Situation/Task brief (~30%) and focus ~70% on your Actions, trade-offs, and quantified Results.',
  },
];
