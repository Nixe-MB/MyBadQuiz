window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: "csa-finals",
  code: "CSA",
  course: "IT1910",
  title: "CSA Finals",
  icon: "🖥️",
  color: "#ffb347",
  description: "Computer Storage, Advanced Architectures, Parallel Computing, Multithreading, High-Performance Computing, and GPU Architecture.",
  source: "IT1910 Handouts 07 & 08",
  boss: {"name":"The Architecture Master","icon":"👾"},
  questions: [

    // ==========================================
    // PART 1: COMPUTER STORAGE
    // ==========================================

    ["A storage device retrieves information by passing through preceding data items until the requested item is reached. Which access method does this describe?",["Random access","Direct addressing","Serial access","Parallel access"],2,"Computer Storage – page 1, types of storage access."],

    ["A system retrieves a requested memory item with nearly the same access time regardless of its location. Which characteristic makes this possible?",["Direct access","Sequential processing","Serial transmission","Data streaming"],0,"Computer Storage – page 1, types of storage access."],

    ["Which storage level provides the CPU with immediate access to program instructions and data?",["Secondary storage","External storage","Magnetic storage","Primary storage"],3,"Hierarchy of Storage – page 1."],

    ["A program stored on a device must first be copied into another memory level before the CPU can access it for execution. Which level originally holds the program?",["Cache memory","Secondary storage","Processor registers","Primary storage"],1,"Hierarchy of Storage – page 1."],

    ["A hard disk records information by changing the magnetic orientation of particles on its surface. What does this process allow the drive to represent?",["Different clock frequencies","Electrical power levels","Binary values","Instruction addresses"],2,"Kinds of Storage – Magnetic Disks, page 1."],

    ["While a disk platter rotates, the read/write head remains positioned over a circular path on its surface. What is this path called?",["Track","Cylinder","Sector","Block"],0,"Magnetic Disks – page 1."],

    ["Several corresponding tracks located across the different surfaces of disk platters form which structure?",["Sector","Cylinder","Cluster","Partition"],1,"Magnetic Disks – page 1."],

    ["A disk surface is traditionally divided into pie-shaped sections. What is the name of each section?",["Track","Cylinder","Block","Sector"],3,"Magnetic Disks – page 1."],

    ["A storage device transfers information in units that can be independently read or written. In the handout's description of disk organization, what is this unit?",["Cylinder","Track","Block","Platter"],2,"Magnetic Disks – page 1."],

    ["A disk head must move toward the track containing the requested information. Which performance measurement describes the time required for this movement?",["Seek time","Rotational delay","Reading time","Access frequency"],0,"Disk Characteristics – page 1."],

    ["The requested sector has not yet rotated beneath the read/write head. Which delay occurs while waiting for the correct position?",["Seek time","Transfer time","Rotational delay","Processing time"],2,"Disk Characteristics – page 2."],

    ["A storage device's access time is calculated using which combination of measurements?",["Reading time and writing time","Seek time and rotational delay","Rotation speed and capacity","Track size and sector count"],1,"Disk Characteristics – page 1."],

    ["A disk manufacturer describes its rotation speed using a measurement based on the number of complete rotations in one minute. What is this unit?",["MB/s","Bytes per sector","Bits per second","RPM"],3,"Disk Characteristics – page 2."],

    ["Which file system is listed in the handout under the Windows operating system?",["EXT","NTFS","APFS","XFS"],1,"Disk Characteristics – page 2, file system list."],

    ["A computer uses a storage medium based on NAND Flash chips for portable and long-term storage. Which storage category does it belong to?",["Magnetic disk","Optical disk","Solid-state memory","Magnetic tape"],2,"Kinds of Storage – page 2."],

    ["A storage technology is selected because of its small size, low power consumption, and lightweight construction. Which technology matches these characteristics?",["Solid-state memory","Magnetic tape","Magnetic disk","Optical disk"],0,"Solid State Memory – page 2."],

    ["An organization wants to improve the speed of reading and writing data using a newer SSD interface technology. Which option is specifically mentioned in the handout?",["PATA","SCSI","SATA","NVMe"],3,"Solid State Memory – page 2."],

    ["Which storage medium uses a laser with a shorter wavelength to allow information to be packed more tightly?",["Magnetic tape","Optical disk","Magnetic disk","Solid-state memory"],1,"Optical Disks – page 2."],

    ["A disc technology can store approximately 4.7 GB on each layer. Which storage technology is being described?",["CD-ROM","Blu-ray","DVD","Magnetic disk"],2,"Optical Disks – page 2."],

    ["An organization needs to preserve backup copies of an entire computer system and move them to an off-site location for long-term storage. Which medium is discussed for this purpose?",["Magnetic tape","Solid-state memory","Optical disk","PATA drive"],0,"Magnetic Tapes – page 2."],

    ["A tape cartridge is ready for operation after being placed inside its drive. What term does the handout use for this condition?",["Streaming","Daisy-chaining","Terminating","Mounted"],3,"Magnetic Tapes – page 2."],

    ["Which storage technology uses a standard format abbreviated as LTO?",["SATA","Magnetic tape","SAS","PATA"],1,"Magnetic Tapes – page 2."],

    ["An older hard drive uses a parallel interface and is also associated with IDE and EIDE terminology. Which controller standard does it use?",["SATA","SAS","PATA","SCSI"],2,"Disk Controller – page 2."],

    ["A motherboard supports a storage interface that uses a thinner cable and allows only one disk drive per controller chip. Which interface is being described?",["SATA","PATA","SCSI","SAS"],0,"Disk Controller – page 3."],

    ["Which connection is specified as having a seven-pin data connector and a cable limit of one meter?",["PATA","SCSI","SAS","SATA"],3,"Disk Controller – page 3."],

    ["A storage installation connects several devices internally and externally through a shared interface. The connected devices are arranged in a chain and require termination at the end. Which technology is used?",["SATA","SCSI","PATA","NVMe"],1,"Disk Controller – page 3."],

    ["Which organization developed the parallel interface standards associated with SCSI?",["IEEE","ISO","ANSI","Khronos Group"],2,"Disk Controller – page 3."],

    ["A storage interface combines serial communication with an extended SCSI instruction set and maintains compatibility with SATA devices. What is it called?",["SAS","PATA","SCSI","IDE"],0,"Disk Controller – page 3."],

    ["A storage system provides a dedicated signal channel to each device and supports full-duplex data operations. Which interface characteristic does this describe?",["PATA","SATA","IDE","SAS"],3,"Disk Controller – page 3."],

    ["A controller reads more information from a disk than the application originally requested. The additional information is temporarily stored for later use. Which enhancement is being applied?",["Disk array","Larger blocks","Access scheduling","Data streaming"],1,"Performance Enhancements – page 3."],

    ["A disk controller recognizes that an application reads sectors sequentially and retrieves upcoming blocks before they are requested. What is this technique called?",["Buffering","Disk mirroring","Pre-fetch or read ahead","Sector scheduling"],2,"Performance Enhancements – page 3."],

    ["An operating system processes disk requests according to the order in which they arrived. Which scheduling algorithm is being used?",["FCFS","STF","SCAN","C-LOOK"],0,"Storage Access Algorithms – page 4."],

    ["A disk head is currently positioned at a particular cylinder. The operating system chooses the next request based on its distance from the current head location. Which algorithm follows this method?",["FCFS","C-SCAN","SCAN","STF"],3,"Storage Access Algorithms – page 4."],

    ["A disk head begins at one end of the disk, handles requests while moving toward the opposite end, and then reverses direction. Which algorithm describes this behavior?",["C-LOOK","SCAN","FCFS","STF"],1,"Storage Access Algorithms – page 4."],

    ["An operating system processes requests while moving across the disk in one direction. After reaching the opposite end, the head returns to the beginning before continuing another sweep. Which algorithm is being described?",["STF","SCAN","C-SCAN","FCFS"],2,"Storage Access Algorithms – pages 4–5."],

    ["Which disk scheduling algorithm improves on C-SCAN by avoiding unnecessary movement all the way to the physical end of the disk when no further request is present?",["C-LOOK","SCAN","FCFS","STF"],0,"Storage Access Algorithms – page 5."],

    ["A storage system writes identical information to two or more drives. During reading, data blocks can be retrieved from different drives. Which disk-array method is being used?",["Striped array","Disk chaining","Data streaming","Mirrored array"],3,"Disk Arrays – page 5."],

    ["A large file is divided into blocks, and different blocks are written simultaneously to separate drives. Which disk-array method describes this arrangement?",["Mirrored array","Striped array","Serial access","Direct access"],1,"Disk Arrays – page 5."],

    ["An organization wants its storage arrangement to provide redundancy while also improving data reliability. Which technology is identified in the handout as a useful type of disk array?",["NVMe","IDE","RAID","LTO"],2,"Disk Arrays – page 5."],

    ["A company wants to provide fast data transfer and coherent access to common corporate information through a dedicated local-area network for storage. Which technology is appropriate?",["SAN","NAS","SATA","PATA"],0,"Cloud Storage Technology – page 6."],

    ["A network storage solution connects storage resources directly to the network and provides access to complete files rather than only blocks. Which technology is described?",["SAN","SCSI","RAID","NAS"],3,"Cloud Storage Technology – page 6."],


    // ==========================================
    // PART 2: ADVANCED ARCHITECTURES
    // ==========================================

    ["A single physical computer is configured to behave as several separate computing environments, each with its own operating system and hardware resources. What concept is being applied?",["Parallel computing","Virtualization","Multithreading","Clustering"],1,"Advanced Architectures – page 1, Virtualization."],

    ["Several simulated computing environments operate while sharing the same physical CPU and I/O facilities. What are these simulated environments called?",["Processing nodes","Threads","Virtual machines","Instruction streams"],2,"Virtualization – page 1."],

    ["An operating system decides how long a task may use the processor before another task receives its turn. Which scheduling concept is being described?",["Preemptive multitasking","Vector processing","Virtualization","Task-level parallelism"],0,"Parallel Computing – page 1."],

    ["A running task is interrupted so another task can execute, after which the original task resumes. Which capability makes this possible?",["Data streaming","Synchronization","Immutable data","Preemption"],3,"Parallel Computing – page 1."],

    ["A computer executes multiple processes within a given time unit, giving the impression that several tasks are being handled together. What capability is involved?",["Vector processing","Multitasking","Disk scheduling","Virtualization"],1,"Parallel Computing – page 1."],

    ["Several operations are divided into smaller execution units that can run within a program. What are these units called?",["Nodes","Processors","Threads","Clusters"],2,"Parallel Computing – page 1."],

    ["Two tasks appear to make progress during overlapping periods, although they do not necessarily execute at the exact same instant. Which concept does this illustrate?",["Concurrency","Parallelism","Synchronization","Preemption"],0,"Parallel Computing – page 1."],

    ["Two processing tasks literally execute at the same time using separate processing resources. Which concept describes this situation?",["Concurrency","Multitasking","Preemption","Parallelism"],3,"Parallel Computing – page 1."],

    ["A programmer wants to understand the relationship between concurrency and parallelism. Which statement follows the handout's explanation?",["Concurrency is a subset of parallelism","Parallelism is a subset of concurrency","Both terms mean exactly the same thing","Parallelism only applies to single-threaded systems"],1,"Parallel Computing – page 1."],

    ["A thread modifies shared memory while another thread reads that location before the modification is finished. What problem may cause the reader to obtain corrupted data?",["Race condition","Deadlock","Data race","Preemption"],2,"Parallel Computing – page 1, shared memory problems."],

    ["Two or more threads attempt to change the same shared data at the same time. Which problem does this describe?",["Data race","Synchronization","Atomic operation","Race condition"],3,"Parallel Computing – page 1, shared memory problems."],

    ["A programmer marks specific sections of code as protected so that only one thread can use the shared resource at a time. Which solution is being implemented?",["Synchronization","Immutable data","Pre-fetching","Task scheduling"],0,"Parallel Computing – page 1, possible solutions."],

    ["A system uses special instructions to ensure that a group of operations is treated as one indivisible operation. Which technique is involved?",["Preemption","Atomic operations","Concurrency","Thread switching"],1,"Parallel Computing – page 1, possible solutions."],

    ["A program shares information among multiple threads, but the information is not allowed to change after it is created. Which approach is being used?",["Synchronization","Atomic operations","Immutable data","Preemptive multitasking"],2,"Parallel Computing – page 1, possible solutions."],

    ["A processor contains multiple processing cores inside a single integrated circuit. What type of processor is being described?",["Multicore microprocessor","Single-core processor","Virtual processor","Vector processor"],0,"Multiprocessor and Multicore Systems – page 1."],

    ["A computing system runs independent programs simultaneously by distributing them across multiple processors. Which form of parallelism is being used?",["Instruction-level parallelism","Vector processing","Hardware multithreading","Task-level parallelism"],3,"Multiprocessor and Multicore Systems – page 2."],

    ["A classification system categorizes parallel computer architectures according to the number of instruction streams and data streams. What is this classification called?",["CPU scheduling","Flynn's Taxonomy","Virtualization","RAID classification"],1,"Flynn's Taxonomy – page 2."],

    ["A processor executes one instruction stream using one data stream during a clock cycle. Which architecture does this represent?",["SIMD","MISD","SISD","MIMD"],2,"Flynn's Taxonomy – page 2."],

    ["A graphics processing system applies the same instruction to multiple different data elements at the same time. Which architecture best represents this operation?",["SIMD","SISD","MISD","MIMD"],0,"Flynn's Taxonomy – page 2."],

    ["A system feeds one data stream into several processing units, each operating on that data through separate instruction streams. Which architecture is described?",["SISD","SIMD","MIMD","MISD"],3,"Flynn's Taxonomy – page 2."],

    ["A modern parallel computer has processors that may execute different instructions while working with different data streams. Which architecture does it follow?",["SIMD","MIMD","SISD","MISD"],1,"Flynn's Taxonomy – page 2."],

    ["A computing architecture is particularly suitable for graphics and image-processing tasks because multiple processing units can apply the same instruction to separate data elements. Which classification fits this workload?",["MIMD","MISD","SIMD","SISD"],2,"Flynn's Taxonomy – page 2."],

    ["A processor switches between multiple threads after every instruction, commonly using a round-robin arrangement while skipping stalled threads. Which multithreading approach is this?",["Fine-grained multithreading","Coarse-grained multithreading","Simultaneous multithreading","Task-level parallelism"],0,"Multithreading – page 2."],

    ["A processor switches from one thread to another only when an expensive stall occurs, such as a last-level cache miss. Which approach is being used?",["Fine-grained multithreading","Simultaneous multithreading","Vector processing","Coarse-grained multithreading"],3,"Multithreading – page 2."],

    ["A processor exploits thread-level parallelism and instruction-level parallelism through a multiple-issue, dynamically scheduled pipeline. Which multithreading type is described?",["Coarse-grained multithreading","Simultaneous multithreading","Fine-grained multithreading","Preemptive multitasking"],1,"Multithreading – page 3."],

    ["An Intel processor allows one physical CPU to appear as two logical CPUs through a particular high-performance computing feature. What is this feature called?",["Vector architecture","SISD","Hyperthreading","Virtualization"],2,"Multithreading – page 3."],

    ["A computing architecture collects data elements from memory, places them into registers, processes them through pipelined execution units, and writes the results back to memory. Which architecture does this describe?",["Vector architecture","Scalar architecture","SISD architecture","Cluster architecture"],0,"Vector/Array Processing – page 3."],

    ["What is identified as the key feature of vector architecture?",["A set of vector registers","A shared disk controller","A collection of independent operating systems","A single instruction queue"],0,"Vector/Array Processing – page 3."],

    ["A computer organization combines the processing capabilities of multiple systems to handle computation-intensive tasks that ordinary workstations cannot efficiently address. What field does this belong to?",["Cloud storage","High-Performance Computing","Serial processing","Virtual memory"],1,"High-Performance Computing – page 3."],

    ["Several independent computers are connected and configured to work together as one computing unit. What is this arrangement called?",["Multicore processor","Virtual machine","Cluster","Vector register"],2,"High-Performance Computing – page 3."],

    ["Within a cluster, each individual computer has its own CPU, memory, and I/O facilities. What term is used for each computer?",["Node","Thread","Core","Channel"],0,"High-Performance Computing – page 3."],

    ["An organization combines several computers to increase computing power, improve fault tolerance, and balance large workloads. Which technology supports these objectives?",["Virtualization","Multithreading","Vector processing","Clustering"],3,"Characteristics of Clustering – page 3."],

    ["A low-cost computing cluster uses multiple inexpensive computers connected through a dedicated private Ethernet network. What type of cluster is described?",["Cloud cluster","Beowulf cluster","Grid cluster","Virtual cluster"],1,"Beowulf Clusters – page 3."],

    ["A cluster is assembled using inexpensive, readily available computer components rather than specialized equipment. Which component category is being used?",["Blade components","Vector components","Commodity-off-the-shelf components","Virtual components"],2,"Beowulf Clusters – page 4."],

    ["A computer component is mounted on a board and inserted into connectors on a rack. Which type of component is being described?",["Blade component","COTS component","Storage node","Processing thread"],0,"Beowulf Clusters – page 4."],

    ["A network uses unused processing capacity from personal workstations connected through a network to solve large problems. Which computing model does this illustrate?",["Cloud computing","Beowulf clustering","Virtualization","Grid computing"],3,"Grid Computing – page 4."],

    ["A large computational problem is divided into small chunks and distributed among available computers for processing. Which computing approach is being applied?",["SISD processing","Grid computing","Serial processing","Magnetic storage"],1,"Grid Computing – page 4."],

    ["An organization moves some of its data center functions to services accessed through the Internet. Which computing model does this describe?",["Grid computing","Beowulf clustering","Cloud computing","Vector processing"],2,"Cloud Computing – page 4."],

    ["A company uses an Internet-based service that provides software applications running on a server and delivers the results to a client's display. Which service model is being used?",["SaaS","IaaS","NAS","SAN"],0,"Cloud Computing – page 4."],

    ["A developer uses a cloud service that provides hardware emulation in the form of virtual machines and networking resources. Which service model is involved?",["SaaS","SAN","NAS","IaaS"],3,"Cloud Computing – page 4."],

    ["An organization wants employees to access shared software, databases, tools, and files from different locations. Which cloud computing advantage supports this requirement?",["Reduced instruction count","User collaboration","Hardware multithreading","Disk scheduling"],1,"Advantages of Cloud Computing – page 4."],

    ["A cloud-based application can increase or decrease its available resources depending on demand. Which characteristic does this demonstrate?",["Fault isolation","Preemption","Scalability","Synchronization"],2,"Advantages of Cloud Computing – page 5."],

    ["A company depends on an Internet-based service, but an interruption in connectivity prevents employees from accessing their work. Which cloud computing risk is demonstrated?",["Loss of connectivity","Data immutability","Processor contention","Disk fragmentation"],0,"Cloud Computing Risks – page 5."],

    ["An organization considers storing confidential information in a cloud service. Which concern requires particular attention because even a small information leak can affect the organization?",["CPU utilization","Thread scheduling","Data compression","Security of the cloud service"],3,"Cloud Computing Risks – page 5."],

    ["A processor is designed specifically to handle 2D and 3D graphics, video, visual computing, and display operations. Which hardware component is being described?",["CPU","GPU","DMA controller","Chipset"],1,"GPU Architecture – page 5."],

    ["A computing approach uses a parallel programming language and an application programming interface without relying on the traditional graphics API and graphics pipeline model. What is this approach called?",["GPGPU","CUDA","GPU computing","Vector architecture"],2,"GPU Architecture – page 5."],

    ["A programmer uses a graphics API and graphics pipeline to perform tasks that are not directly related to graphics. Which approach is being described?",["General-Purpose computation on GPU","SIMD","SaaS","Task-level parallelism"],0,"GPU Architecture – page 5."],

    ["A software platform provides a scalable parallel programming model for GPUs and allows programmers to bypass traditional graphics interfaces. Which technology is being described?",["OpenGL","OpenCL","Vulkan","CUDA"],3,"GPU Architecture – page 5."],

    ["A developer needs an open graphics standard originally proposed and defined by Silicon Graphics Incorporated. Which API should be identified?",["Direct3D","OpenGL","OpenCL","Vulkan"],1,"GPU Architecture – page 5, graphics APIs."],

    ["Which graphics API is associated with Microsoft DirectX multimedia programming interfaces?",["OpenCL","Vulkan","Direct3D","CUDA"],2,"GPU Architecture – page 5, graphics APIs."],

    ["A developer selects an API made by Khronos Group that the handout associates with GPU memory buffering. Which API is being referenced?",["OpenCL","OpenGL","Direct3D","CUDA"],0,"GPU Architecture – page 5, graphics APIs."],

    ["A cross-platform computing API is identified in the handout as being used by AMD. Which API is it?",["Direct3D","OpenGL","OpenCL","Vulkan"],3,"GPU Architecture – page 5, graphics APIs."]

  ]
});