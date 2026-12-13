/* AS and A Level Computer Science: CIE 9618, Oxford AQA, Edexcel IAL */
(function (N) {
  const c = (t) => `cie/as/cs/-/${t}`;
  const c2 = (t) => `cie/a2/cs/-/${t}`;
  const o = (t) => `oxaqa/as/cs/-/${t}`;
  const o2 = (t) => `oxaqa/a2/cs/-/${t}`;
  const e = (t) => `edexcel/as/cs/-/${t}`;
  const e2 = (t) => `edexcel/a2/cs/-/${t}`;

  N([c('Information Representation'), o('Fundamentals of Data Representation'), e('Data')], [
    'Number bases: binary, denary, hexadecimal; binary coded decimal (BCD) stores each denary digit in 4 bits.',
    'Two’s complement for signed integers; binary addition and subtraction; overflow.',
    'Binary prefixes (kibi 2¹⁰, mebi 2²⁰) versus decimal prefixes (kilo 10³, mega 10⁶).',
    'Character sets: ASCII (7-bit), extended ASCII and Unicode (UTF-8, UTF-16) for all languages.',
    'Bitmaps: resolution × colour depth gives file size; metadata stores dimensions. Vector graphics store objects and properties, scaling without loss.',
    'Sound: sampling rate and resolution (bit depth) affect quality and size. Nyquist: sample at least twice the highest frequency.',
    'Compression: lossy (JPEG, MP3) and lossless (run-length encoding, dictionary/Huffman). Encryption (AQA): Caesar, Vernam (one-time pad is theoretically unbreakable).',
    'Error checking: parity bits, majority voting and check digits.'
  ], [
    ['Represent −5 in 8-bit two’s complement.', '11111011'],
    ['What is the Nyquist theorem?', 'Sample at least twice the highest frequency in the signal.'],
    ['Bitmap versus vector?', 'Bitmaps store pixels; vectors store shapes as mathematical objects and scale without quality loss.'],
    ['Why use Unicode instead of ASCII?', 'It can represent characters from all writing systems.']
  ], [
    ['Largest positive 8-bit two’s complement value:', ['127', '128', '255', '256'], 0, '01111111.'],
    ['A 1024 × 768 image with 8-bit colour needs', ['768 KiB', '6 MiB', '1 MiB', '96 KiB'], 0, '786 432 bytes = 768 KiB.'],
    ['RLE compresses AAAABBB to', ['4A3B', 'A4B3', 'AB43', 'AAAABBB'], 0, 'Count then character (one common format).']
  ]);

  N([c('Communication'), o('Communication and Networking'), e('Communication and the Internet')], [
    'LANs and WANs; client–server versus peer-to-peer models; thin and thick clients.',
    'Topologies: bus, star, mesh, hybrid. Star networks use a switch and are robust to single cable faults.',
    'Wired (copper, fibre) versus wireless (Wi-Fi, Bluetooth) transmission. Wi-Fi uses CSMA/CA to avoid collisions; Ethernet uses CSMA/CD.',
    'Hardware: NIC, switch, router, wireless access point, bridge, repeater.',
    'The internet uses IP addresses (IPv4 32-bit, IPv6 128-bit), DNS, routers and packet switching. Public and private IP addresses; subnet masks.',
    'Protocols and the TCP/IP stack: application (HTTP, FTP, SMTP, POP3), transport (TCP, UDP), internet (IP), link layers.',
    'Serial versus parallel and synchronous versus asynchronous transmission; bit rate and bandwidth (AQA).',
    'Cloud computing: on-demand computing resources over the internet; benefits and drawbacks.'
  ], [
    ['Difference between TCP and UDP?', 'TCP is reliable and connection-based; UDP is faster with no delivery guarantee.'],
    ['Why was IPv6 introduced?', 'IPv4 has too few addresses.'],
    ['What does CSMA/CA do?', 'Checks the channel is clear before transmitting to avoid collisions on wireless networks.'],
    ['What is a thin client?', 'A device that relies on a server for most processing and storage.']
  ], [
    ['IPv6 addresses are', ['32-bit', '64-bit', '128-bit', '48-bit'], 2, 'Much larger address space.'],
    ['Which layer does TCP belong to?', ['Application', 'Transport', 'Internet', 'Link'], 1, 'TCP provides end-to-end delivery.'],
    ['Which device connects different networks?', ['Switch', 'Router', 'Hub', 'Repeater'], 1, 'Routers forward between networks.']
  ]);

  N([c('Hardware'), o('Fundamentals of Computer Systems'), e('Computers')], [
    'Hardware is the physical components; software is the programs. System software (OS, utilities, translators) and application software.',
    'Memory: RAM (SRAM fast cache, DRAM main memory), ROM, PROM, EPROM, EEPROM.',
    'Secondary storage: magnetic, optical and solid state (flash); compare capacity, speed, cost and durability.',
    'Embedded systems, input and output devices (laser printer, 3D printer, touch screens, microphones, sensors and actuators).',
    'Logic gates: AND, OR, NOT, NAND, NOR, XOR; build truth tables and circuits.',
    'Boolean algebra (AQA): De Morgan’s laws, simplification; half and full adders, D-type flip-flops.',
    'Translators: assembler, compiler, interpreter; high-level versus low-level languages.'
  ], [
    ['SRAM versus DRAM?', 'SRAM is faster and needs no refresh (used for cache); DRAM is cheaper and denser (main memory).'],
    ['State De Morgan’s laws.', 'NOT(A AND B) = NOT A OR NOT B; NOT(A OR B) = NOT A AND NOT B.'],
    ['What does a full adder add?', 'Two bits plus a carry-in, giving a sum and carry-out.'],
    ['What is an embedded system?', 'A computer built into a larger device to perform a dedicated function.']
  ], [
    ['NAND output for inputs 1, 1:', ['0', '1', '2', 'undefined'], 0, 'AND = 1, inverted.'],
    ['Simplify A + A·B.', ['A', 'B', 'A·B', 'A + B'], 0, 'Absorption law.'],
    ['Which memory can be erased electrically and rewritten?', ['ROM', 'PROM', 'EEPROM', 'SRAM only'], 2, 'Electrically erasable PROM.']
  ]);

  N([c('Processor Fundamentals'), o('Computer Organisation and Architecture')], [
    'Von Neumann architecture: shared memory for data and instructions; Harvard architecture separates them.',
    'Registers: PC, MAR, MDR, CIR, ACC, index register, status register.',
    'System buses: address bus (one way), data bus (two way), control bus. Wider address bus addresses more memory.',
    'Fetch–decode–execute cycle in register transfer notation, e.g. MAR ← [PC]; PC ← [PC] + 1; MDR ← [[MAR]]; CIR ← [MDR].',
    'Performance: clock speed, number of cores, cache size, bus width.',
    'Assembly language: opcode and operand; addressing modes (immediate, direct, indirect, indexed, relative). Bit manipulation with shifts, AND, OR, XOR masks.',
    'Interrupts: checked at the end of each cycle; an interrupt service routine runs after saving register contents.'
  ], [
    ['Role of the MAR?', 'Holds the address of the memory location being read or written.'],
    ['Which bus is one-directional?', 'The address bus.'],
    ['What is immediate addressing?', 'The operand is the actual value to use.'],
    ['When does the CPU check for interrupts?', 'At the end of each fetch–execute cycle.']
  ], [
    ['A 16-bit address bus can address', ['16 locations', '65 536 locations', '256 locations', '1 million locations'], 1, '2¹⁶.'],
    ['To clear the lower 4 bits of a byte, AND with', ['00001111', '11110000', '11111111', '00000000'], 1, 'Zeros clear bits.'],
    ['Which register holds the instruction being decoded?', ['PC', 'MAR', 'CIR', 'ACC'], 2, 'Current instruction register.']
  ]);

  N(c('System Software'), [
    'Operating system functions: memory management, file management, security, hardware (device) management, process management and user interface.',
    'Utility software: disk formatter, virus checker, defragmenter, disk repair, file compression, backup.',
    'Program libraries provide pre-written code; dynamic link libraries (DLLs) are loaded at run time and shared between programs.',
    'Translators: assembler, compiler (whole program, executable, fast to run) and interpreter (line by line, easier debugging).',
    'Java and similar languages are partly compiled to intermediate code and then interpreted.',
    'IDE features: prettyprint, context-sensitive prompts, dynamic syntax checks, expand and collapse code blocks, breakpoints, single stepping, variable watch.'
  ], [
    ['Advantage of a DLL?', 'Saves memory and storage because code is shared and loaded only when needed.'],
    ['Why use an interpreter during development?', 'Errors are shown line by line, making debugging easier.'],
    ['Name three IDE debugging features.', 'Breakpoints, single stepping and variable watch windows.'],
    ['What does a defragmenter do?', 'Rearranges file fragments into contiguous blocks to speed up access.']
  ], [
    ['Which produces an executable file?', ['Interpreter', 'Compiler', 'Text editor', 'Debugger'], 1, 'Compiled object code.'],
    ['Prettyprint means', ['printing to paper', 'colour-coding and indenting code', 'compiling', 'running code'], 1, 'Improves readability.'],
    ['Managing which process gets the CPU is', ['file management', 'process management', 'memory management', 'security'], 1, 'Scheduling.']
  ]);

  N(c2('System Software'), [
    'OS goals: maximise resource use and provide a user interface that hides hardware complexity.',
    'Process states: running, ready, blocked. Scheduling algorithms: first come first served, shortest job first, shortest remaining time, round robin.',
    'Interrupts and the role of the kernel in multitasking.',
    'Memory management: paging (fixed-size pages and frames), segmentation (variable-size), virtual memory using disk; disk thrashing when pages swap excessively.',
    'Compiler stages: lexical analysis (tokens, symbol table), syntax analysis (parse tree, BNF and syntax diagrams), code generation, optimisation.',
    'Reverse Polish notation (RPN) evaluates expressions using a stack without brackets.'
  ], [
    ['What is disk thrashing?', 'Excessive swapping of pages between RAM and disk that slows the system.'],
    ['Paging versus segmentation?', 'Pages are fixed size; segments are logical variable-size blocks.'],
    ['What happens in lexical analysis?', 'Whitespace and comments are removed and code is converted into tokens.'],
    ['Convert (3 + 4) × 2 to RPN.', '3 4 + 2 ×']
  ], [
    ['Evaluate 5 1 2 + 4 × + 3 − (RPN):', ['14', '12', '18', '9'], 0, '5 + (1 + 2) × 4 − 3.'],
    ['Round robin scheduling gives each process', ['unlimited time', 'a fixed time slice', 'priority only', 'no CPU time'], 1, 'Time slices in turn.'],
    ['BNF is used in', ['code generation', 'syntax analysis', 'linking', 'loading'], 1, 'Defines grammar rules.']
  ]);

  N(c2('Hardware and Virtual Machines'), [
    'RISC uses a small set of simple instructions, mostly one clock cycle each, many registers; CISC uses complex instructions taking several cycles.',
    'Pipelining overlaps fetch, decode and execute stages of different instructions; branches and interrupts can flush the pipeline.',
    'Parallel processing: SISD, SIMD, MISD, MIMD architectures; massively parallel computers.',
    'Virtual machines emulate one computer system on another; benefits include testing and running legacy software; drawbacks include performance loss.',
    'Boolean algebra and Karnaugh maps simplify logic circuits; half adder, full adder, SR and JK flip-flops.'
  ], [
    ['Two features of RISC?', 'Simple instructions and many general-purpose registers.'],
    ['What can disrupt a pipeline?', 'Branch instructions and interrupts.'],
    ['What does SIMD mean?', 'Single instruction, multiple data: one instruction applied to many data items at once.'],
    ['Give one benefit of a virtual machine.', 'Running multiple operating systems on one machine or testing safely.']
  ], [
    ['Graphics processing mainly uses', ['SISD', 'SIMD', 'MISD', 'none'], 1, 'Same operation on many pixels.'],
    ['A JK flip-flop with J = K = 1 will', ['reset', 'set', 'toggle', 'hold'], 2, 'Toggles on each clock pulse.'],
    ['Karnaugh maps are used to', ['speed up RAM', 'simplify Boolean expressions', 'translate code', 'store data'], 1, 'Grouping adjacent 1s.']
  ]);

  N(e2('Operating Systems and Architecture'), [
    'OS roles: managing processes, memory, files, devices, security and user interfaces.',
    'Scheduling: round robin, first come first served, priority, shortest job first; process states and context switching.',
    'Memory management: paging, segmentation and virtual memory.',
    'CPU architecture: Von Neumann versus Harvard; registers; fetch–decode–execute cycle.',
    'Performance improvements: pipelining, multiple cores, cache levels (L1, L2, L3), GPUs for parallel tasks.',
    'RISC versus CISC instruction sets and their trade-offs.'
  ], [
    ['What is context switching?', 'Saving the state of one process and loading another so the CPU can switch tasks.'],
    ['Why have cache levels?', 'Faster small caches near the CPU reduce average memory access time.'],
    ['Why are GPUs good for some tasks?', 'They have many cores that process data in parallel.'],
    ['Harvard architecture advantage?', 'Instructions and data can be fetched at the same time.']
  ], [
    ['Which cache is fastest?', ['L1', 'L2', 'L3', 'RAM'], 0, 'Closest to the core.'],
    ['Virtual memory uses', ['extra RAM chips', 'secondary storage as RAM', 'cache', 'ROM'], 1, 'Swaps pages to disk.'],
    ['Pipelining improves', ['clock speed', 'instruction throughput', 'storage capacity', 'security'], 1, 'More instructions completed per unit time.']
  ]);

  N(c('Security, Privacy and Data Integrity'), [
    'Security protects data from loss or unauthorised access; privacy keeps personal data confidential; integrity keeps data accurate and consistent.',
    'Threats: malware (virus, worm, spyware, ransomware), hacking, phishing, pharming, denial of service.',
    'Protection: user accounts and passwords, biometrics, firewalls, anti-malware, encryption, access rights, backups.',
    'Validation checks data is reasonable: range, format, length, presence, existence, check digit.',
    'Verification checks data is accurately entered or transferred: double entry, visual check, parity check, checksum.',
    'Backups and disaster recovery protect against data loss.'
  ], [
    ['Security versus privacy?', 'Security protects data from loss or access; privacy controls who may see personal data.'],
    ['Name three validation checks.', 'Range, format and presence checks.'],
    ['What is a checksum?', 'A value calculated from a block of data and sent with it to detect transmission errors.'],
    ['How does a firewall help?', 'Filters incoming and outgoing traffic against rules.']
  ], [
    ['Typing data twice and comparing is', ['validation', 'verification', 'encryption', 'compression'], 1, 'Double entry verification.'],
    ['A date entered as 32/13/2025 would be caught by', ['a length check', 'a range check', 'a presence check', 'a parity check'], 1, 'Day and month out of range.'],
    ['Malware that disguises itself as useful software:', ['worm', 'trojan', 'virus', 'adware'], 1, 'Trojan horse.']
  ]);

  N(c2('Communication and Internet Technologies'), [
    'Protocols define rules for communication; the TCP/IP suite has application, transport, internet and link layers.',
    'Application protocols: HTTP, FTP, POP3, IMAP, SMTP; BitTorrent for peer-to-peer file sharing.',
    'Circuit switching reserves a dedicated path (telephone); packet switching splits data into packets that take different routes.',
    'Routers use routing tables to forward packets; packet headers include source and destination addresses, sequence number and hop count.',
    'Benefits of packet switching: efficient use of lines, resilient to failure; drawbacks: packets can arrive out of order or be delayed.'
  ], [
    ['How does BitTorrent work?', 'Peers download pieces of a file from many other peers simultaneously, coordinated by trackers.'],
    ['Circuit versus packet switching?', 'Circuit switching uses a dedicated path; packet switching shares routes and sends packets independently.'],
    ['What does a hop count prevent?', 'Packets circulating forever.'],
    ['Which protocol retrieves email from a server and can sync folders?', 'IMAP.']
  ], [
    ['Which protocol sends email between servers?', ['POP3', 'IMAP', 'SMTP', 'FTP'], 2, 'Simple Mail Transfer Protocol.'],
    ['A dedicated path for the whole call is', ['packet switching', 'circuit switching', 'routing', 'multiplexing'], 1, 'Traditional telephone networks.'],
    ['Which layer adds IP addresses?', ['Application', 'Transport', 'Internet', 'Link'], 2, 'Internet layer.']
  ]);

  N(c2('Security'), [
    'Encryption: plaintext becomes ciphertext using a key. Symmetric uses one shared key; asymmetric uses a public key to encrypt and a private key to decrypt.',
    'Key distribution is a problem for symmetric encryption; asymmetric encryption solves it but is slower.',
    'Quantum cryptography uses photon properties to detect eavesdropping when exchanging keys.',
    'SSL/TLS secures client–server communication: handshake, certificate check, session key exchange.',
    'Digital signatures: a hash of the message encrypted with the sender’s private key; the receiver checks with the public key.',
    'Digital certificates, issued by certificate authorities, bind a public key to an identity.'
  ], [
    ['How does a digital signature prove the sender?', 'Only the sender’s private key could produce a signature that their public key verifies.'],
    ['What does a certificate authority do?', 'Issues digital certificates confirming that a public key belongs to an organisation.'],
    ['Why use symmetric keys after the TLS handshake?', 'Symmetric encryption is faster for bulk data.'],
    ['What is a hash?', 'A fixed-length value computed from data; small changes produce very different hashes.']
  ], [
    ['To send a confidential message to Ali, encrypt with', ['your private key', 'Ali’s public key', 'Ali’s private key', 'no key'], 1, 'Only Ali’s private key can decrypt.'],
    ['A digital signature is created with the sender’s', ['public key', 'private key', 'certificate only', 'password'], 1, 'Verified with the public key.'],
    ['TLS mainly provides', ['compression', 'secure, encrypted communication', 'faster downloads', 'routing'], 1, 'Confidentiality and authentication.']
  ]);

  N(e2('Network Protocols and Security'), [
    'TCP/IP stack layers and how data is encapsulated with headers at each layer.',
    'Protocols: HTTP/HTTPS, FTP, SMTP, IMAP, DNS, DHCP, TCP and UDP. Ports identify services (e.g. 80 HTTP, 443 HTTPS).',
    'Network security threats: malware, interception, man-in-the-middle, DDoS, SQL injection, social engineering.',
    'Defences: firewalls (packet filtering, stateful inspection), proxy servers, encryption, VPNs, authentication and access control.',
    'Symmetric and asymmetric encryption, hashing, digital signatures and certificates.',
    'Penetration testing and security policies.'
  ], [
    ['What does DHCP do?', 'Automatically assigns IP addresses to devices on a network.'],
    ['Port number for HTTPS?', '443'],
    ['What is a man-in-the-middle attack?', 'An attacker secretly intercepts and possibly alters communication between two parties.'],
    ['How does a VPN protect data?', 'It creates an encrypted tunnel over a public network.']
  ], [
    ['Which protocol converts domain names to IP addresses?', ['DHCP', 'DNS', 'FTP', 'ARP'], 1, 'Domain Name System.'],
    ['A firewall that tracks connection states is', ['packet filtering', 'stateful inspection', 'proxy', 'NAT'], 1, 'It remembers active connections.'],
    ['SQL injection exploits', ['weak Wi-Fi', 'unvalidated user input in queries', 'old hardware', 'cookies'], 1, 'Malicious SQL in input fields.']
  ]);

  N([c('Ethics and Ownership'), o('Consequences of Uses of Computing'), e('The Bigger Picture')], [
    'Professional ethics: codes of conduct (e.g. BCS, ACM, IEEE) require competence, honesty and acting in the public interest.',
    'Copyright protects creative work; software licences: proprietary, open source, freeware, shareware, commercial.',
    'Artificial intelligence raises issues of bias, accountability, job displacement and privacy.',
    'Legislation: data protection, computer misuse, copyright, and regulation of surveillance.',
    'Moral and cultural issues: digital divide, surveillance, censorship, automated decision making.',
    'Environmental impact: energy consumption, e-waste and sustainable computing.'
  ], [
    ['Open source versus proprietary licence?', 'Open source lets users view, modify and share code; proprietary restricts access and changes.'],
    ['Why do professional bodies publish codes of conduct?', 'To set standards of ethical behaviour for computing professionals.'],
    ['Give an ethical issue with AI.', 'Biased training data leading to unfair decisions.'],
    ['What is the digital divide?', 'Unequal access to technology between groups or countries.']
  ], [
    ['Software that can be used free but not modified is typically', ['open source', 'freeware', 'public domain', 'shareware only'], 1, 'Free to use, source closed.'],
    ['Accessing a system without permission breaks', ['copyright law', 'computer misuse law', 'consumer law', 'no law'], 1, 'Unauthorised access is illegal.'],
    ['A shareware licence usually', ['is always free', 'allows a trial before paying', 'includes source code', 'bans use'], 1, 'Try before you buy.']
  ]);

  N([c('Databases'), e2('Relational Databases')], [
    'Limitations of flat files: redundancy, inconsistency, data dependence. Relational databases fix these.',
    'Terms: entity, table, record (tuple), field (attribute), primary key, candidate key, secondary key, foreign key, referential integrity.',
    'Entity-relationship diagrams: one-to-one, one-to-many, many-to-many (resolved with a link table).',
    'Normalisation: 1NF (atomic values, no repeating groups), 2NF (no partial dependencies), 3NF (no non-key dependencies).',
    'DBMS features: data dictionary, logical schema, access rights, query processor, developer interface.',
    'SQL DDL (CREATE TABLE, ALTER) and DML (SELECT with JOIN, WHERE, GROUP BY, ORDER BY; INSERT, UPDATE, DELETE).'
  ], [
    ['What is referential integrity?', 'Every foreign key value must match an existing primary key value.'],
    ['How is a many-to-many relationship implemented?', 'With a link table containing foreign keys to both tables.'],
    ['Requirement for 3NF?', 'In 2NF and no non-key attribute depends on another non-key attribute.'],
    ['What is a data dictionary?', 'Metadata describing the database structure, fields and types.']
  ], [
    ['SQL to count students per class:', ['SELECT Class, COUNT(*) FROM Student GROUP BY Class;', 'SELECT COUNT Class;', 'COUNT(*) FROM Student ORDER BY Class;', 'GROUP Student BY Class;'], 0, 'GROUP BY with COUNT.'],
    ['Repeating groups are removed in', ['1NF', '2NF', '3NF', 'BCNF'], 0, 'First normal form.'],
    ['A key made of two fields is a', ['foreign key', 'composite key', 'secondary key', 'candidate key only'], 1, 'Composite primary key.']
  ]);

  N(o2('Fundamentals of Databases and Big Data'), [
    'Relational database concepts: entities, attributes, primary, foreign and composite keys; entity relationship modelling.',
    'Normalisation to third normal form to reduce redundancy and update anomalies.',
    'SQL for queries and data definition; client–server databases handle concurrent access with record locking, serialisation, timestamp ordering and commitment ordering.',
    'Big Data: volume, velocity and variety; data too large or unstructured for traditional databases.',
    'Big Data is processed across many machines (distributed processing); functional programming suits this because functions have no side effects.',
    'Fact-based models and graph schemas represent Big Data as facts and relationships.'
  ], [
    ['Three Vs of Big Data?', 'Volume, velocity and variety.'],
    ['Why is record locking needed?', 'To stop two users updating the same record at once and losing changes.'],
    ['Why does functional programming suit Big Data?', 'Stateless functions can run in parallel across many machines.'],
    ['What is an update anomaly?', 'Inconsistency caused when duplicated data is updated in one place but not another.']
  ], [
    ['Social media posts, images and videos are an example of Big Data’s', ['volume only', 'variety', 'velocity only', 'validity'], 1, 'Many data types.'],
    ['Sensor data arriving every millisecond shows', ['variety', 'velocity', 'veracity', 'value'], 1, 'Speed of arrival.'],
    ['Which avoids lost updates?', ['Record locking', 'Normalisation', 'Indexing', 'Compression'], 0, 'Controls concurrent access.']
  ]);

  N([c('Algorithm Design and Problem-Solving'), o('Systematic Approach to Problem Solving'), e('Problem Solving')], [
    'Computational thinking: abstraction, decomposition, pattern recognition and algorithmic thinking.',
    'Represent algorithms with structured English, pseudocode, flowcharts and structure charts.',
    'Stepwise refinement breaks a problem into smaller sub-problems until each is easy to program.',
    'Standard algorithms: linear and binary search, bubble and insertion sort; totalling, counting, finding max and min.',
    'Trace tables test algorithms by tracking variable values.',
    'Structure charts show module hierarchy and parameters passed; state-transition diagrams show states and events.'
  ], [
    ['What is stepwise refinement?', 'Breaking a problem into smaller steps repeatedly until each step is simple.'],
    ['Purpose of a structure chart?', 'Showing how a program is divided into modules and how data passes between them.'],
    ['What is pattern recognition?', 'Spotting similarities between problems to reuse solutions.'],
    ['Why use a trace table?', 'To check an algorithm’s logic by following variable values step by step.']
  ], [
    ['Binary search on 1000 sorted items needs at most about', ['10 comparisons', '100', '500', '1000'], 0, '2¹⁰ = 1024.'],
    ['Insertion sort builds the sorted list by', ['swapping adjacent pairs repeatedly', 'inserting each item into its correct place', 'splitting and merging', 'choosing a pivot'], 1, 'One item at a time.'],
    ['Removing unnecessary detail is', ['decomposition', 'abstraction', 'iteration', 'selection'], 1, 'Abstraction.']
  ]);

  N([c('Software Development'), o2('Systematic Approach to Problem Solving')], [
    'Program development life cycle: analysis, design, coding, testing, maintenance.',
    'Models: waterfall (sequential), iterative, rapid application development (prototyping with user feedback).',
    'Analysis: requirements, user interviews, objectives. Design: data structures, algorithms, interface.',
    'Testing: white-box, black-box, dry run, walkthrough, integration, alpha, beta and acceptance testing; normal, extreme, boundary and erroneous data.',
    'Maintenance: corrective (fix bugs), adaptive (respond to change), perfective (improve performance).',
    'Evaluate the final solution against the original objectives and user feedback.'
  ], [
    ['Name the three types of maintenance.', 'Corrective, adaptive and perfective.'],
    ['Black-box versus white-box testing?', 'Black-box tests inputs and outputs without seeing code; white-box tests every path through the code.'],
    ['What is beta testing?', 'Testing by a group of real users outside the development team before release.'],
    ['Advantage of RAD?', 'Users give feedback on prototypes, so the product matches their needs.']
  ], [
    ['Updating software for a new operating system is', ['corrective', 'adaptive', 'perfective', 'preventive only'], 1, 'Adapts to changed environment.'],
    ['Testing at the edge of the valid range uses', ['normal data', 'boundary data', 'erroneous data', 'random data'], 1, 'Values at limits.'],
    ['The waterfall model is', ['iterative', 'sequential', 'agile', 'random'], 1, 'Each stage completes before the next.']
  ]);

  N([c('Data Types and Structures'), o('Fundamentals of Data Structures')], [
    'Primitive types: integer, real, char, string, Boolean, date.',
    'Records group related fields of different types; arrays store elements of the same type (1D and 2D) with indexes.',
    'Text files and binary files: open, read, write, append and close; end-of-file checks.',
    'Abstract data types: stack (LIFO, push and pop, top pointer), queue (FIFO, enqueue and dequeue, front and rear pointers), linked list (nodes with data and pointer).',
    'Circular queues reuse space; priority queues serve by priority.',
    'Static structures have fixed size; dynamic structures grow and shrink using the heap.'
  ], [
    ['Stack versus queue?', 'Stack is last-in first-out; queue is first-in first-out.'],
    ['What is a record?', 'A collection of related fields that may be of different types.'],
    ['Why use a circular queue?', 'It reuses freed space at the front.'],
    ['Static versus dynamic data structure?', 'Static has fixed size at compile time; dynamic can change size at run time.']
  ], [
    ['Push 3, push 5, pop, push 7. Top of the stack:', ['3', '5', '7', 'empty'], 2, '5 was popped.'],
    ['Enqueue A, B, C then dequeue. Removed item:', ['A', 'B', 'C', 'none'], 0, 'First in, first out.'],
    ['Each linked list node holds', ['only data', 'data and a pointer', 'two arrays', 'a key only'], 1, 'Pointer to the next node.']
  ]);

  N([c('Programming'), o('Fundamentals of Programming'), e('Programming')], [
    'Variables, constants, assignment and data types; meaningful identifiers.',
    'Constructs: sequence, selection (IF, CASE) and iteration (FOR, WHILE, REPEAT UNTIL); nested structures.',
    'Built-in functions: string handling (substring, length, upper), arithmetic (DIV, MOD, round), random number generation.',
    'Subroutines: procedures and functions; parameters passed by value (copy) or by reference (address).',
    'Local and global variables; scope; recursion (a subroutine calling itself with a base case).',
    'Exception handling (AQA, Edexcel): try and catch blocks handle run-time errors gracefully.',
    'Introduction to object-oriented programming (AQA AS): classes, objects, methods and attributes.'
  ], [
    ['By value versus by reference?', 'By value passes a copy; by reference passes the address so changes affect the original.'],
    ['Why avoid global variables?', 'They can be changed anywhere, making bugs hard to trace.'],
    ['What must every recursive function have?', 'A base case that stops the recursion.'],
    ['What is exception handling?', 'Code that catches run-time errors and responds without crashing.']
  ], [
    ['MOD(17, 4) =', ['1', '4', '4.25', '13'], 0, 'Remainder.'],
    ['A function differs from a procedure because it', ['has parameters', 'returns a value', 'is longer', 'uses loops'], 1, 'Return value.'],
    ['Factorial(3) by recursion calls itself how many extra times before the base case 0?', ['1', '2', '3', '4'], 2, 'Calls for 2, 1 and 0.']
  ]);

  N(o('Theory of Computation'), [
    'Abstraction: representational, generalisation, procedural, functional and data abstraction; information hiding.',
    'Decomposition and composition of problems; automation.',
    'Finite state machines (FSMs): states, transitions and inputs; state transition diagrams and tables; Mealy machines produce outputs.',
    'Sets, regular expressions and regular languages (A2); Turing machines show what is computable.',
    'Algorithms can be compared by efficiency (time and space complexity).',
    'Some problems are intractable (no polynomial-time solution) or non-computable (the halting problem).'
  ], [
    ['What is an FSM?', 'A model with a finite number of states that changes state in response to inputs.'],
    ['What is information hiding?', 'Hiding the details of an object that do not contribute to its essential characteristics.'],
    ['State the halting problem.', 'It is impossible to write a program that decides for every program and input whether it halts.'],
    ['Representational abstraction?', 'Removing unnecessary details to model a problem.']
  ], [
    ['An FSM accepting binary strings with an even number of 1s needs at least', ['1 state', '2 states', '3 states', '4 states'], 1, 'Even and odd states.'],
    ['A tube map is an example of', ['decomposition', 'representational abstraction', 'recursion', 'iteration'], 1, 'Irrelevant details removed.'],
    ['Which machine model defines computability?', ['FSM', 'Turing machine', 'Mealy machine', 'Stack'], 1, 'Universal model of computation.']
  ]);

  N(c2('Data Representation (User-defined and Floating-point)'), [
    'User-defined types: non-composite (enumerated, pointer) and composite (record, set, class).',
    'File organisation: serial, sequential and random (direct access via hashing); choose by access method.',
    'Floating-point numbers: mantissa and exponent in two’s complement; normalised when the first two bits of the mantissa differ.',
    'Normalisation maximises precision for a given number of bits.',
    'More mantissa bits give precision; more exponent bits give range.',
    'Rounding errors occur because some decimals cannot be represented exactly; overflow and underflow can happen.'
  ], [
    ['Effect of more mantissa bits?', 'Greater precision.'],
    ['What makes a floating-point number normalised?', 'Mantissa starts 01 (positive) or 10 (negative).'],
    ['Example of an enumerated type?', 'TYPE Day = (Mon, Tue, Wed, Thu, Fri)'],
    ['Why can 0.1 not be stored exactly?', 'It has no finite binary fraction representation.']
  ], [
    ['Mantissa 0.1010000, exponent 0011. Value:', ['5', '2.5', '10', '0.625'], 0, '0.625 × 2³.'],
    ['Which file organisation suits fast direct lookup?', ['serial', 'sequential', 'random (hashed)', 'none'], 2, 'Hashing gives the location.'],
    ['Increasing exponent bits mainly increases', ['precision', 'range', 'speed', 'accuracy of 0.1'], 1, 'Larger and smaller magnitudes.']
  ]);

  N(c2('Artificial Intelligence (AI)'), [
    'Graphs represent problems as nodes and weighted edges; used in AI for route finding.',
    'Dijkstra’s algorithm finds shortest paths from a start node by repeatedly choosing the closest unvisited node.',
    'A* algorithm adds a heuristic (estimated distance to the goal) to focus the search.',
    'Machine learning: supervised (labelled data), unsupervised (finds patterns) and reinforcement learning (rewards).',
    'Deep learning uses artificial neural networks with many hidden layers; trained by back propagation of errors.',
    'Regression predicts continuous values from data.'
  ], [
    ['How does A* differ from Dijkstra?', 'A* adds a heuristic estimate to the goal, so it explores fewer nodes.'],
    ['What is supervised learning?', 'Training a model on labelled input–output examples.'],
    ['What is back propagation?', 'Adjusting neural network weights by passing the error backwards through the layers.'],
    ['What is reinforcement learning?', 'An agent learns by trial and error from rewards and penalties.']
  ], [
    ['Grouping customers without labels is', ['supervised', 'unsupervised', 'reinforcement', 'regression'], 1, 'Clustering finds patterns.'],
    ['A game agent learning from scores uses', ['supervised learning', 'reinforcement learning', 'unsupervised learning', 'regression'], 1, 'Rewards guide learning.'],
    ['Dijkstra’s algorithm finds', ['a minimum spanning tree', 'shortest paths', 'sorted lists', 'cycles'], 1, 'Shortest distance from the source.']
  ]);

  N([c2('Computational Thinking and Problem-Solving'), o2('Further Algorithms (Search, Sort, Traversal, Big-O Notation)'), e2('Advanced Data Structures and Algorithms')], [
    'Searching: linear O(n); binary O(log n) on sorted data; binary search tree search O(log n) average.',
    'Sorting: bubble and insertion O(n²); merge sort O(n log n); quick sort O(n log n) average.',
    'Big-O notation describes how time or space grows with input size: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ).',
    'Abstract data types: stacks, queues, linked lists, binary trees, graphs, dictionaries; implement with arrays and pointers.',
    'Tree traversals: pre-order, in-order (gives sorted order for a BST) and post-order. Graph traversals: depth-first (stack) and breadth-first (queue).',
    'Shortest path: Dijkstra’s algorithm. Recursion versus iteration trade-offs.'
  ], [
    ['Time complexity of merge sort?', 'O(n log n)'],
    ['Which traversal of a BST gives sorted output?', 'In-order.'],
    ['Which data structure does breadth-first search use?', 'A queue.'],
    ['What does O(1) mean?', 'Constant time regardless of input size.']
  ], [
    ['Doubling n for an O(n²) algorithm multiplies time by about', ['2', '4', '8', 'log 2'], 1, '(2n)² = 4n².'],
    ['Depth-first traversal uses a', ['queue', 'stack', 'heap', 'hash table'], 1, 'Or recursion.'],
    ['Post-order visits the root', ['first', 'in the middle', 'last', 'never'], 2, 'Left, right, root.']
  ]);

  N(o2('Further Data Structures (Trees, Graphs, Hash Tables)'), [
    'Graphs: vertices and edges; directed or undirected; weighted. Represented by adjacency matrices (dense graphs) or adjacency lists (sparse graphs).',
    'Trees are connected, undirected graphs with no cycles; rooted trees have a root and parent–child relationships. Binary trees have at most two children.',
    'Hash tables map keys to positions using a hash function; collisions are handled by rehashing (open addressing) or chaining.',
    'Dictionaries store key–value pairs, often implemented with hash tables.',
    'Vectors can be represented as lists or dictionaries; operations include addition, scalar multiplication and dot product.',
    'Priority queues and circular queues extend basic queues.'
  ], [
    ['When is an adjacency list better than a matrix?', 'For sparse graphs, as it uses less memory.'],
    ['What is a collision in a hash table?', 'Two keys hashing to the same location.'],
    ['Define a tree in graph terms.', 'A connected, undirected graph with no cycles.'],
    ['What is a dictionary?', 'A collection of key–value pairs with lookup by key.']
  ], [
    ['Hash function key MOD 7 for key 23 gives', ['2', '3', '5', '16'], 0, '23 = 3 × 7 + 2.'],
    ['An adjacency matrix for n vertices has', ['n entries', 'n² entries', '2n entries', 'log n entries'], 1, 'n × n.'],
    ['Storing collided items in a linked list at each slot is', ['rehashing', 'chaining', 'probing', 'sorting'], 1, 'Separate chaining.']
  ]);

  N([c2('Further Programming (OOP, Recursion, Exception Handling)'), e2('Object-Oriented and Functional Programming')], [
    'Programming paradigms: low-level, imperative (procedural), object-oriented, declarative and functional.',
    'OOP: classes, objects, attributes, methods, constructors, encapsulation (private attributes with getters and setters), inheritance, polymorphism (overriding) and containment (aggregation).',
    'Recursion: base case and general case; uses the call stack; can be elegant but uses more memory than iteration.',
    'Exception handling: try, except/catch and finally blocks deal with run-time errors such as file not found or division by zero.',
    'Declarative programming (CIE: Prolog) uses facts, rules and queries.',
    'Functional programming (Edexcel): first-class functions, immutability, higher-order functions (map, filter, reduce) and no side effects.'
  ], [
    ['What is encapsulation?', 'Bundling data with the methods that act on it and hiding internal details.'],
    ['What is polymorphism?', 'Methods with the same name behaving differently in different classes.'],
    ['Disadvantage of recursion?', 'Each call uses stack space; deep recursion can overflow the stack.'],
    ['What does map do?', 'Applies a function to every item of a list, returning a new list.']
  ], [
    ['A subclass gaining the attributes of its parent shows', ['encapsulation', 'inheritance', 'polymorphism', 'abstraction'], 1, 'Inheritance.'],
    ['filter(even, [1, 2, 3, 4]) returns', ['[1, 3]', '[2, 4]', '[1, 2, 3, 4]', '6'], 1, 'Keeps elements that pass the test.'],
    ['A constructor is used to', ['delete an object', 'initialise a new object', 'compile a class', 'catch errors'], 1, 'Sets up initial attribute values.']
  ]);

  N(o2('Functional Programming'), [
    'Functional programs are built from functions; a function maps a domain to a co-domain.',
    'Functions are first-class objects: they can be passed as arguments, returned and assigned.',
    'Function application and partial application (fixing some arguments); composition of functions (g ∘ f).',
    'Higher-order functions: map, filter and fold (reduce).',
    'Lists: head and tail, empty list, prepend and append.',
    'No side effects and immutable data make parallel processing easier, useful for Big Data.'
  ], [
    ['What is partial application?', 'Fixing some arguments of a function to produce a new function with fewer arguments.'],
    ['What does fold do?', 'Reduces a list to a single value by combining elements with a function.'],
    ['Head and tail of [4, 7, 9]?', 'Head 4, tail [7, 9].'],
    ['What is function composition?', 'Combining two functions so the output of one is the input of the other.']
  ], [
    ['fold (+) 0 [1, 2, 3, 4] =', ['4', '10', '24', '0'], 1, 'Sum of the list.'],
    ['map (×2) [1, 2, 3] =', ['[2, 4, 6]', '[1, 2, 3, 2]', '6', '[3, 4, 5]'], 0, 'Doubles each element.'],
    ['If f(x) = x + 1 and g(x) = 2x, (g ∘ f)(3) =', ['7', '8', '6', '9'], 1, 'f first: 4, then g: 8.']
  ]);
})(window.StudyApp.notes.N);
