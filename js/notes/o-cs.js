/* O Level / International GCSE Computer Science: CIE 2210, Oxford AQA 9210, Edexcel 4CP0 */
(function (N) {
  const c = (t) => `cie/o/cs/-/${t}`;
  const o = (t) => `oxaqa/o/cs/-/${t}`;
  const e = (t) => `edexcel/o/cs/-/${t}`;

  N([c('Data Representation'), o('Data Representation'), e('Data (Binary, Data Representation, Data Storage and Compression, Encryption)')], [
    'Computers use binary (base 2) because circuits have two states. Convert between binary, denary (base 10) and hexadecimal (base 16).',
    'Hex is shorter and easier for people to read: each hex digit is 4 bits. Used for colour codes, MAC addresses and memory dumps.',
    'Binary addition can cause overflow when the result needs more bits than are available. Logical shifts multiply or divide by powers of 2.',
    'Two’s complement represents negative numbers: the leftmost bit has a negative place value (−128 in 8 bits).',
    'Text uses character sets: ASCII (7 or 8 bits) and Unicode (more bits, covers all languages and emoji).',
    'Images: file size = width × height × colour depth (bits). Sound: size = sample rate × bit depth × seconds (× channels).',
    'Units: 8 bits = 1 byte; 1 KiB = 1024 bytes (binary prefixes) or 1 kB = 1000 bytes.',
    'Compression: lossy removes data permanently (JPEG, MP3); lossless keeps all data (run-length encoding, ZIP). Encryption scrambles data so only key holders can read it (e.g. Caesar cipher, symmetric and asymmetric).'
  ], [
    ['Convert binary 1011 0110 to denary.', '182'],
    ['Why is hexadecimal used?', 'It is shorter and easier for humans to read than binary, and converts to it easily.'],
    ['What is overflow?', 'When a calculation produces a value too large to fit in the available bits.'],
    ['Lossy or lossless for a text document?', 'Lossless, because no characters can be lost.']
  ], [
    ['Hex 3F in denary is', ['36', '48', '63', '315'], 2, '3 × 16 + 15 = 63.'],
    ['An 800 × 600 image with 24-bit colour needs how many bytes?', ['480 000', '1 440 000', '11 520 000', '24 000'], 1, '800 × 600 × 24 ÷ 8 = 1 440 000.'],
    ['A logical left shift of 2 places on an unsigned binary number', ['divides by 2', 'multiplies by 4', 'adds 2', 'multiplies by 2'], 1, 'Each left shift doubles the value.']
  ]);

  N(c('Data Transmission'), [
    'Data is split into packets with a header (source, destination IP address, packet number), payload and trailer (error check).',
    'Packet switching: packets take different routes through routers and are reassembled in order at the destination.',
    'Serial sends one bit at a time over one wire (reliable over distance); parallel sends several bits at once (fast but only over short distances because of skew).',
    'Simplex is one direction only; half-duplex both directions but not at once; full-duplex both at once.',
    'USB is a common serial standard: it supplies power, is universal and auto-detects devices.',
    'Error detection: parity bits (odd or even), parity blocks, checksums, echo checks and check digits. ARQ resends data if an acknowledgement is not received in time.',
    'Encryption protects data in transit. Symmetric uses one shared key; asymmetric uses a public key to encrypt and a private key to decrypt.'
  ], [
    ['What is in a packet header?', 'Sender and receiver IP addresses, packet number and protocol details.'],
    ['Why is parallel transmission used only over short distances?', 'Bits can arrive at slightly different times (skew).'],
    ['What is an echo check?', 'The receiver sends the data back so the sender can compare it with the original.'],
    ['Difference between half-duplex and full-duplex?', 'Half-duplex sends both ways but one at a time; full-duplex sends both ways at once.']
  ], [
    ['With even parity, which byte has an error?', ['1010 0101', '1110 0011', '1111 0000', '0000 0011'], 1, '1110 0011 has five 1s, an odd number, so even parity fails.'],
    ['A walkie-talkie uses', ['simplex', 'half-duplex', 'full-duplex', 'parallel'], 1, 'Both can talk, but not at the same time.'],
    ['Which method asks for data to be resent after a timeout?', ['Checksum', 'Parity check', 'ARQ', 'Check digit'], 2, 'Automatic Repeat reQuest uses acknowledgements and timeouts.']
  ]);

  N([c('Hardware'), o('Computer Systems'), e('Computers (Machines and Computational Modelling, Hardware, Logic, Software, Programming Languages)')], [
    'The von Neumann model stores data and instructions in the same memory. The CPU fetches, decodes and executes instructions.',
    'CPU parts: control unit (manages the cycle), ALU (calculations and logic) and registers such as PC, MAR, MDR, CIR and accumulator. Buses carry addresses, data and control signals.',
    'Performance depends on clock speed, number of cores and cache size.',
    'Memory: RAM is volatile and holds running programs; ROM is non-volatile and holds start-up instructions. Virtual memory uses storage when RAM is full.',
    'Secondary storage: magnetic (HDD, cheap, large), solid state (SSD, fast, no moving parts) and optical (CD, DVD, Blu-ray).',
    'Input devices (keyboard, scanner, microphone, sensors) and output devices (monitor, printer, speaker, actuators). Embedded systems are computers built into other devices.',
    'Logic gates: AND, OR, NOT, NAND, NOR, XOR. Truth tables list outputs for every input combination.',
    'Software: system software (operating systems, utilities) and application software. High-level languages are translated by compilers or interpreters; assembly by an assembler.'
  ], [
    ['What does the ALU do?', 'Carries out arithmetic and logical operations.'],
    ['Why is RAM described as volatile?', 'It loses its contents when the power is switched off.'],
    ['Give two factors that affect CPU performance.', 'Clock speed and number of cores (also cache size).'],
    ['Compiler versus interpreter?', 'A compiler translates the whole program into machine code at once; an interpreter translates and runs one line at a time.']
  ], [
    ['Which register holds the address of the next instruction?', ['MAR', 'MDR', 'PC', 'CIR'], 2, 'The program counter.'],
    ['Which storage has no moving parts?', ['HDD', 'SSD', 'DVD', 'Magnetic tape'], 1, 'Solid state uses flash memory.'],
    ['An AND gate outputs 1 when', ['either input is 1', 'both inputs are 1', 'both inputs are 0', 'the inputs differ'], 1, 'AND needs both inputs to be 1.']
  ]);

  N(c('Software'), [
    'System software runs the computer (operating system, utilities); application software lets users do tasks (word processors, browsers).',
    'Operating system jobs: managing memory, files, peripherals and multitasking, providing a user interface, handling security and interrupts.',
    'Interrupts are signals that tell the CPU to stop and deal with an event; an interrupt service routine handles it, then the CPU resumes.',
    'Utility software: antivirus, defragmentation, backup, compression, disk formatting.',
    'High-level languages are portable and easy to read; low-level languages (assembly, machine code) give direct hardware control.',
    'Translators: compiler (whole program, produces an executable, reports all errors), interpreter (line by line, stops at the first error), assembler (assembly to machine code).',
    'An IDE provides an editor, error diagnostics, run-time environment and debugging tools.'
  ], [
    ['Give three functions of an operating system.', 'Memory management, file management and managing peripherals.'],
    ['What is an interrupt?', 'A signal to the CPU that an event needs immediate attention.'],
    ['Name two features of an IDE.', 'Code editor and debugger (also error diagnostics, auto-complete).'],
    ['Why use a low-level language?', 'To control hardware directly or write very fast, compact code.']
  ], [
    ['Which is application software?', ['Antivirus', 'Operating system', 'Spreadsheet', 'Device driver'], 2, 'It performs a user task.'],
    ['Which translator reports all errors after translating the whole program?', ['Interpreter', 'Compiler', 'Assembler', 'Linker'], 1, 'Compilers translate everything first.'],
    ['Defragmentation software', ['removes viruses', 'reorganises files on a hard disk', 'compresses images', 'backs up data'], 1, 'It puts file parts together to speed up access.']
  ]);

  N(c('The Internet and its Uses'), [
    'The internet is the global network of networks; the World Wide Web is a collection of web pages accessed over the internet.',
    'A URL has a protocol (https), domain name and file path. DNS translates domain names into IP addresses.',
    'HTTP transfers web pages; HTTPS encrypts them using SSL/TLS, shown by a padlock and digital certificate.',
    'Web browsers render HTML, store bookmarks, history and cookies. Cookies store user data (session or persistent).',
    'Digital currency and blockchain: transactions are recorded in a shared, tamper-evident ledger.',
    'Cyber threats: brute-force attacks, data interception, DDoS, hacking, malware (viruses, worms, trojans, spyware, ransomware), phishing, pharming and social engineering.',
    'Protection: firewalls, anti-malware, strong passwords and two-step verification, proxy servers, SSL, biometrics and access levels.'
  ], [
    ['What does DNS do?', 'Converts a domain name into an IP address.'],
    ['Difference between phishing and pharming?', 'Phishing uses fake messages to trick users; pharming redirects them to a fake website through malicious code.'],
    ['What is a cookie?', 'A small file saved by a website on the user’s device to remember information.'],
    ['What does a firewall do?', 'Monitors and filters traffic between a computer and the network, blocking unauthorised access.']
  ], [
    ['Which protocol encrypts web traffic?', ['HTTP', 'FTP', 'HTTPS', 'SMTP'], 2, 'HTTPS uses SSL/TLS.'],
    ['A DDoS attack aims to', ['steal passwords', 'flood a server so it cannot respond', 'encrypt files for ransom', 'redirect DNS'], 1, 'Many devices send requests at once.'],
    ['Malware that copies itself across a network without a host file is a', ['virus', 'worm', 'trojan', 'spyware'], 1, 'Worms self-replicate independently.']
  ]);

  N(c('Automated and Emerging Technologies'), [
    'Automated systems use sensors, a microprocessor and actuators to control a process with little human input (e.g. greenhouse, traffic lights).',
    'Sensors measure temperature, light, pressure, moisture, motion, pH and so on. Readings are converted by an ADC and compared with set values.',
    'Robots are programmable machines that sense, move and carry out tasks; used in factories, medicine, homes and agriculture.',
    'Robots are consistent and work continuously, but are expensive and can replace human jobs.',
    'Artificial intelligence: machines that simulate human intelligence. Expert systems use a knowledge base, rule base, inference engine and interface.',
    'Machine learning lets a program improve its performance by learning from data without being explicitly reprogrammed.'
  ], [
    ['Name the three main parts of an automated system.', 'Sensors, a microprocessor (controller) and actuators.'],
    ['What are the parts of an expert system?', 'Knowledge base, rule base, inference engine and user interface.'],
    ['What is machine learning?', 'A form of AI where a program improves by learning from data.'],
    ['Give one disadvantage of robots.', 'High set-up and maintenance cost (or job losses).']
  ], [
    ['Which converts a sensor’s analogue signal for a microprocessor?', ['DAC', 'ADC', 'Actuator', 'Router'], 1, 'Analogue-to-digital converter.'],
    ['In a greenhouse, what opens the windows?', ['Sensor', 'Actuator', 'ADC', 'Database'], 1, 'Actuators produce physical movement.'],
    ['Which part of an expert system applies rules to facts?', ['Knowledge base', 'Inference engine', 'Interface', 'Explanation system'], 1, 'The inference engine reasons with the rules.']
  ]);

  N([c('Algorithm Design and Problem-Solving'), o('Algorithms'), e('Problem Solving (Algorithms, Decomposition and Abstraction)')], [
    'Computational thinking: decomposition (break into smaller parts), abstraction (remove unnecessary detail) and algorithmic thinking.',
    'The program development life cycle: analysis, design, coding, testing (and maintenance).',
    'Algorithms are shown with flowcharts, pseudocode or structure diagrams.',
    'Linear search checks each item in turn; binary search halves a sorted list each time, so it is much faster for large lists.',
    'Bubble sort swaps adjacent items over repeated passes; merge sort splits lists and merges them in order (faster for large data).',
    'Totalling, counting, finding maximum, minimum and average are standard methods.',
    'Validation checks data is reasonable (range, length, type, presence, format, check digit); verification checks it was entered correctly (double entry, visual check).',
    'Test data: normal, abnormal (erroneous), extreme and boundary. Trace tables follow variable values step by step.'
  ], [
    ['What is abstraction?', 'Removing unnecessary detail to focus on what matters for solving the problem.'],
    ['What must be true for a binary search?', 'The data must be sorted.'],
    ['Validation versus verification?', 'Validation checks data is sensible; verification checks it matches the original.'],
    ['What is boundary test data?', 'Values at the edge of what should be accepted and just outside it.']
  ], [
    ['Maximum comparisons for a binary search of 32 items?', ['5 or 6', '16', '31', '32'], 0, 'log₂ 32 = 5, so about 5–6 comparisons.'],
    ['A range check would reject which age (allowed 11–18)?', ['11', '15', '18', '21'], 3, '21 is outside the range.'],
    ['After one pass of bubble sort on 5, 3, 8, 1 the list is', ['3, 5, 1, 8', '1, 3, 5, 8', '3, 1, 5, 8', '5, 3, 1, 8'], 0, 'Swaps: 5/3, then 5 and 8 stay, then 8/1.']
  ]);

  N([c('Programming'), o('Programming'), e('Programming (Constructs, Data Types, Structures, Input and Output, Operators, Subprograms)')], [
    'Data types: integer, real (float), char, string and Boolean.',
    'Variables hold values that can change; constants are fixed. Use meaningful identifiers.',
    'Three constructs: sequence, selection (IF, CASE) and iteration (count-controlled FOR, condition-controlled WHILE and REPEAT…UNTIL).',
    'Operators: arithmetic (+ − * / DIV MOD ^), comparison (= <> < > <= >=) and Boolean (AND OR NOT).',
    'String handling: length, substring, upper and lower case, concatenation.',
    'Arrays store many values of the same type under one name; 2D arrays have rows and columns. Indexes usually start at 0 or 1.',
    'Subprograms: procedures carry out a task; functions return a value. Parameters pass data in; local variables exist only inside the subprogram.',
    'File handling: open, read, write and close files so data persists after the program ends.'
  ], [
    ['Function versus procedure?', 'A function returns a value; a procedure does not.'],
    ['What does MOD return?', 'The remainder after integer division.'],
    ['When is a WHILE loop better than a FOR loop?', 'When the number of repetitions is not known in advance.'],
    ['What is a local variable?', 'A variable declared inside a subprogram that can only be used there.']
  ], [
    ['17 DIV 5 =', ['2', '3', '3.4', '5'], 1, 'Integer division ignores the remainder.'],
    ['Which data type suits “is the door open”?', ['Integer', 'String', 'Boolean', 'Real'], 2, 'True or false.'],
    ['A REPEAT…UNTIL loop always runs', ['zero times', 'at least once', 'exactly ten times', 'forever'], 1, 'The condition is tested at the end.']
  ]);

  N([c('Databases'), o('Relational Databases and SQL')], [
    'A database is an organised collection of data. A table holds records (rows) made of fields (columns).',
    'Each field has a data type: text, integer, real, date/time, Boolean.',
    'A primary key uniquely identifies each record. A foreign key links to the primary key of another table.',
    'Relational databases reduce data redundancy (duplication) and inconsistency by splitting data into linked tables.',
    'SQL: SELECT fields FROM table WHERE condition ORDER BY field ASC/DESC. Use AND, OR, LIKE and wildcards.',
    'Aggregate functions: SUM, COUNT, AVG, MAX, MIN. INSERT, UPDATE and DELETE change data.',
    'Validation rules in a database stop invalid data from being entered.'
  ], [
    ['What is a primary key?', 'A field whose value uniquely identifies each record.'],
    ['What is a foreign key?', 'A field in one table that links to the primary key of another table.'],
    ['Why use more than one table?', 'To avoid redundant data and keep data consistent.'],
    ['Write SQL to show all names from Students sorted A–Z.', 'SELECT Name FROM Students ORDER BY Name ASC;']
  ], [
    ['Which SQL keyword filters records?', ['FROM', 'WHERE', 'ORDER BY', 'SELECT'], 1, 'WHERE applies a condition.'],
    ['COUNT(*) returns', ['the total of a field', 'the number of records', 'the highest value', 'the average'], 1, 'It counts rows.'],
    ['A row in a table is a', ['field', 'record', 'key', 'query'], 1, 'Each row is one record.']
  ]);

  N(c('Boolean Logic'), [
    'Logic gates: NOT (inverts), AND (1 only if both 1), OR (1 if either 1), NAND (NOT AND), NOR (NOT OR), XOR (1 if inputs differ).',
    'Truth tables list every combination of inputs: 2 inputs give 4 rows, 3 inputs give 8 rows.',
    'Logic circuits combine gates; write the Boolean expression from the circuit, or draw the circuit from a statement.',
    'Logic expressions use AND, OR and NOT, e.g. X = (A AND B) OR NOT C.',
    'Problem statements (e.g. alarm sounds if the door is open AND the system is armed) translate into expressions and circuits.'
  ], [
    ['When does XOR output 1?', 'When the two inputs are different.'],
    ['How many rows in a truth table with 3 inputs?', '8'],
    ['What is a NAND gate?', 'An AND gate followed by NOT: output is 0 only when both inputs are 1.'],
    ['Output of NOR when both inputs are 0?', '1']
  ], [
    ['A = 1, B = 0. A XOR B =', ['0', '1', 'undefined', '2'], 1, 'Inputs differ.'],
    ['A = 1, B = 1. A NAND B =', ['0', '1', '2', 'undefined'], 0, 'AND gives 1, NOT gives 0.'],
    ['X = A AND NOT B. When is X = 1?', ['A = 1, B = 1', 'A = 1, B = 0', 'A = 0, B = 0', 'A = 0, B = 1'], 1, 'A must be 1 and B must be 0.']
  ]);

  N([o('Computer Networks'), e('Communication and the Internet (Networks, Network Security, The Internet and World Wide Web)')], [
    'A network connects devices to share resources. LANs cover a small area; WANs cover large areas and often use leased lines. PANs are personal (Bluetooth).',
    'Wired connections (Ethernet) are fast and reliable; wireless (Wi-Fi) is flexible but slower and less secure.',
    'Topologies: star (central switch, one cable failure affects one device) and bus or mesh (many routes in mesh).',
    'Protocols: TCP/IP, HTTP/HTTPS, FTP, SMTP, IMAP/POP. The TCP/IP model has application, transport, internet and link layers.',
    'Hardware: NIC, switch, router, wireless access point. IP addresses identify devices on a network; MAC addresses identify network cards.',
    'Network security: firewalls, encryption, passwords, access levels, MAC address filtering, physical security.',
    'The internet is a global network of networks; the web is pages and resources accessed via browsers using URLs and DNS.',
    'Client–server networks have a central server; peer-to-peer networks treat all devices equally.'
  ], [
    ['Name the four layers of the TCP/IP model.', 'Application, transport, internet and link.'],
    ['What does a router do?', 'Forwards packets between networks using IP addresses.'],
    ['Advantage of a star topology?', 'If one cable fails, only that device is affected.'],
    ['Client–server versus peer-to-peer?', 'Client–server has a central server managing resources; in peer-to-peer every device has equal status.']
  ], [
    ['Which protocol sends email?', ['FTP', 'SMTP', 'HTTP', 'IMAP'], 1, 'Simple Mail Transfer Protocol.'],
    ['Which address is permanently assigned to a network card?', ['IP address', 'MAC address', 'URL', 'Port number'], 1, 'MAC addresses are burned in at manufacture.'],
    ['A network in one school building is a', ['WAN', 'LAN', 'PAN', 'MAN'], 1, 'Small geographical area.']
  ]);

  N(o('Cyber Security'), [
    'Cyber security protects networks, systems and data from attack, damage or unauthorised access.',
    'Social engineering tricks people: phishing (fake emails), blagging (invented scenario), shouldering (watching someone enter a PIN).',
    'Malware: viruses, worms, trojans, spyware, adware and ransomware.',
    'Technical threats: weak passwords, unpatched software, misconfigured access rights, removable media, SQL injection, brute-force and DDoS attacks.',
    'Defences: strong passwords and multi-factor authentication, firewalls, anti-malware, automatic updates, encryption, CAPTCHA, biometrics, user training.',
    'Penetration testing simulates attacks to find weaknesses before criminals do.'
  ], [
    ['What is blagging?', 'Inventing a scenario to persuade someone to give out information.'],
    ['What is penetration testing?', 'Authorised simulated attacks to find vulnerabilities.'],
    ['How does SQL injection work?', 'Malicious SQL is typed into an input box to access or change a database.'],
    ['Why are software updates important?', 'They patch security holes that attackers could exploit.']
  ], [
    ['Malware that encrypts files and demands payment is', ['spyware', 'adware', 'ransomware', 'a worm'], 2, 'Ransomware demands a ransom.'],
    ['Watching someone type their PIN is', ['phishing', 'shouldering', 'pharming', 'blagging'], 1, 'Also called shoulder surfing.'],
    ['Multi-factor authentication requires', ['one long password', 'two or more types of evidence', 'biometrics only', 'a CAPTCHA'], 1, 'Something you know, have or are.']
  ]);

  N([o('Ethical, Legal and Environmental Impacts of Digital Technology'), e('The Bigger Picture (Emerging Trends, Issues and Impact)')], [
    'Ethical issues: privacy, surveillance, the digital divide, automation replacing jobs, bias in algorithms.',
    'Legal issues: data protection laws (store data securely, use it only for stated purposes), computer misuse laws (unauthorised access is illegal), copyright and software licences.',
    'Open source software can be changed and shared; proprietary software is closed and licensed.',
    'Environmental impact: energy use of data centres, mining of rare metals, e-waste. Reduce by recycling, reusing devices and using energy-efficient hardware.',
    'Emerging trends: artificial intelligence, the Internet of Things, cloud computing, quantum computing, wearable technology and autonomous vehicles.',
    'Technology brings benefits (communication, healthcare, education) and risks (cybercrime, addiction, loss of privacy).'
  ], [
    ['What is the digital divide?', 'The gap between people who have access to digital technology and those who do not.'],
    ['Give two rules of data protection.', 'Data must be kept secure and used only for the stated purpose (also accurate, not kept longer than needed).'],
    ['Open source versus proprietary software?', 'Open source code can be viewed and modified; proprietary code is closed and licensed.'],
    ['Name one environmental problem of computing.', 'E-waste containing toxic materials (or high energy use).']
  ], [
    ['Gaining access to a computer without permission breaks', ['copyright law', 'computer misuse law', 'data protection rules only', 'no law'], 1, 'Unauthorised access is a computer misuse offence.'],
    ['Which is an emerging technology?', ['Floppy disks', 'Internet of Things', 'Dial-up modems', 'CRT monitors'], 1, 'IoT connects everyday devices.'],
    ['Which reduces e-waste?', ['Upgrading every year', 'Refurbishing old devices', 'Landfill disposal', 'Burning devices'], 1, 'Reuse extends device life.']
  ]);
})(window.StudyApp.notes.N);
