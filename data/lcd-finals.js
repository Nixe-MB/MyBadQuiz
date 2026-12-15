window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: "lcd-finals",
  code: "LCD",
  course: "IT2014",
  title: "LCD Finals",
  icon: "🔌",
  color: "#38bdf8",
  description: "Multiplexers, Demultiplexers, Shift Registers, Counters, and Memory.",
  source: "06 Handout 1",
  boss: {"name":"The Logic Circuit Master","icon":"⚡"},
  questions: [

    // ==========================================
    // PART 1: MULTIPLEXERS
    // ==========================================

    ["A digital circuit receives several input signals but allows only one of them to reach a single destination. What type of circuit performs this operation?",["Decoder","Multiplexer","Demultiplexer","Counter"],1,"Multiplexer and Demultiplexer – page 1."],

    ["Which description correctly identifies the main function of a multiplexer?",["Distributes one input among several outputs","Stores binary information permanently","Selects one input and connects it to a single output","Converts binary information into decimal"],2,"Multiplexer – page 1."],

    ["A multiplexer has eight data inputs. How many selection inputs are required?",["3","2","4","8"],0,"Multiplexer – page 1, number of selection inputs."],

    ["A multiplexer contains four data inputs and two selection lines. What is its configuration?",["2-to-1","8-to-1","1-to-4","4-to-1"],3,"Multiplexer Types – page 1."],

    ["A 2-to-1 multiplexer receives two data inputs, D0 and D1. What happens when its selection line is LOW?",["D1 is connected to the output","D0 is connected to the output","Both inputs are connected to the output","The output is disabled"],1,"2-to-1 Multiplexer – page 1."],

    ["A selection signal changes from LOW to HIGH in a 2-to-1 multiplexer. Which input becomes connected to the output?",["D0","Both D0 and D1","D1","Neither input"],2,"2-to-1 Multiplexer – page 1."],

    ["A digital system needs to select one of four independent data signals using two control signals. Which circuit configuration is appropriate?",["4-to-1 multiplexer","1-to-4 demultiplexer","2-to-1 multiplexer","1-to-2 demultiplexer"],0,"Multiplexer Types – page 1."],

    ["In a 4-to-1 multiplexer, which component determines which AND gate is enabled to pass its input data?",["Output line","Data input","OR gate","Selection lines"],3,"4-to-1 Multiplexer – page 1."],

    ["A communication system converts several parallel data lines into a single serial data stream. Which application of a multiplexer is being demonstrated?",["Data acquisition","Parallel-to-serial conversion","Memory refreshing","Boolean storage"],1,"Applications of Multiplexer – page 1."],

    ["A digital circuit requires several data signals to be directed through a common output path. Which multiplexer application supports this requirement?",["Security monitoring","Memory storage","Data routing","Signal amplification"],2,"Applications of Multiplexer – page 1."],

    ["A control circuit uses a multiplexer to determine the order in which different operations are carried out. Which application does this represent?",["Operation sequencing","Data acquisition","Synchronous transmission","Memory refreshing"],0,"Applications of Multiplexer – page 1."],

    ["A circuit uses a multiplexer to produce a required logical output based on selected input combinations. Which application is involved?",["Data routing","Parallel-to-serial conversion","Operation sequencing","Logic function generation"],3,"Applications of Multiplexer – page 1."],


    // ==========================================
    // PART 2: DEMULTIPLEXERS
    // ==========================================

    ["A digital circuit accepts one input signal and directs it toward one of several output destinations. What is this circuit called?",["Multiplexer","Demultiplexer","Shift register","Counter"],1,"Multiplexer and Demultiplexer – page 1."],

    ["Which statement correctly describes the relationship between a multiplexer and a demultiplexer?",["Both have multiple inputs and multiple outputs","A demultiplexer selects one input from several sources","A demultiplexer performs the opposite function of a multiplexer","Both circuits are primarily used for permanent data storage"],2,"Demultiplexer – page 1."],

    ["How many data inputs does a basic demultiplexer have?",["One","Two","Four","Eight"],0,"Demultiplexer – page 1, circuit components."],

    ["A demultiplexer has one data input and four possible output destinations. How many selection lines are required?",["One","Four","Three","Two"],3,"DEMUX Types – page 1."],

    ["A 1-to-2 demultiplexer receives a HIGH selection signal. To which output is the input signal directed?",["Y0","Y1","Both Y0 and Y1","Neither output"],1,"1-to-2 Demultiplexer – page 1."],

    ["A 1-to-2 demultiplexer has its selection input set to LOW. Which output receives the input signal?",["Y1","Both outputs","Y0","No output"],2,"1-to-2 Demultiplexer – page 1."],

    ["A digital system uses a single input line and four output lines. The output is selected using two control signals. Which configuration is being used?",["1-to-4 demultiplexer","4-to-1 multiplexer","2-to-1 multiplexer","1-to-2 demultiplexer"],0,"1-to-4 Demultiplexer – page 1."],

    ["A computer control system needs to enable different rows of memory chips based on an address. Which circuit can perform this selection?",["Shift register","Multiplexer","Counter","Demultiplexer"],3,"Applications of Demultiplexer – page 1."],

    ["A computer has several I/O devices, and its control system needs to select a particular device for data transfer. Which application is demonstrated?",["Logic function generation","Selecting different I/O devices","Parallel-to-serial conversion","Data compression"],1,"Applications of Demultiplexer – page 1."],

    ["A digital system uses a demultiplexer to enable one of several functional units. What is the main purpose of this arrangement?",["To permanently store information","To increase memory capacity","To direct a signal to a selected destination","To convert serial data into parallel data"],2,"Applications of Demultiplexer – page 1."],

    ["Which application of a demultiplexer involves transmitting data according to a common timing arrangement?",["Synchronous data transmission systems","Disk scheduling","Memory refreshing","Parallel processing"],0,"Applications of Demultiplexer – page 1."],

    ["A circuit uses a demultiplexer to construct a required Boolean expression. Which application is being used?",["Data routing","Operation sequencing","Signal amplification","Boolean function implementation"],3,"Applications of Demultiplexer – page 1."],

    ["An electronic system collects signals from multiple sources and directs them through selected output paths. Which demultiplexer application is most relevant?",["Memory refreshing","Data acquisition systems","Parallel-to-serial conversion","Permanent storage"],1,"Applications of Demultiplexer – page 1."],


    // ==========================================
    // PART 3: SHIFT REGISTERS
    // ==========================================

    ["A sequential logic circuit stores binary information and transfers it between connected flip-flops whenever a clock event occurs. What is this circuit called?",["Multiplexer","Demultiplexer","Shift register","Decoder"],2,"Registers and Counters – page 1."],

    ["What is the main component used to construct a shift register?",["Flip-flops","Resistors","Capacitors","Operational amplifiers"],0,"Registers and Counters – page 1."],

    ["A shift register transfers information from one flip-flop to the next when a particular timing event occurs. Which event controls this transfer?",["Selection signal","Reset signal","Power interruption","Clock occurrence"],3,"Registers and Counters – page 1."],

    ["A digital circuit accepts one bit of information at a time and also produces its output one bit at a time. Which shift register type is being described?",["SIPO","SISO","PIPO","PISO"],1,"Basic Types of Shift Registers – page 2."],

    ["A system receives data serially but needs to provide the collected bits simultaneously through multiple output lines. Which shift register is appropriate?",["PISO","PIPO","SIPO","SISO"],2,"Basic Types of Shift Registers – page 2."],

    ["A shift register accepts information through multiple parallel input lines. Which general input method does this describe?",["Parallel input","Serial input","Sequential output","Bidirectional output"],0,"Basic Types of Shift Registers – page 2."],

    ["A computer system needs to convert a parallel data word into a serial data stream. Which shift register type is designed for this conversion?",["SISO","SIPO","PIPO","PISO"],3,"Basic Types of Shift Registers – page 2."],

    ["A shift register is capable of moving stored information either to the left or to the right depending on its control signals. What type is this?",["Serial shift register","Bidirectional shift register","Ring counter","Parallel register"],1,"Basic Types of Shift Registers – page 2."],

    ["Which control mechanism determines the direction in which a bidirectional shift register moves its stored data?",["Clock frequency alone","Number of flip-flops","Signals on appropriate control input lines","Output voltage level"],2,"Bidirectional Shift Registers – page 2."],

    ["A shift register is used to move data between connected flip-flops and is also useful for multiplication and division operations. Which circuit is being described?",["Shift register","Demultiplexer","Multiplexer","Memory decoder"],0,"Registers and Counters – page 1."],

    ["A digital circuit uses a group of flip-flops to temporarily hold binary information while transferring it between different parts of the system. Which device is most appropriate?",["Demultiplexer","Multiplexer","Comparator","Shift register"],3,"Registers and Counters – page 1."],

    ["Which type of shift register accepts information one bit at a time and produces the stored information through multiple parallel outputs?",["PISO","SIPO","SISO","PIPO"],1,"Basic Types of Shift Registers – page 2."],


    // ==========================================
    // PART 4: COUNTERS
    // ==========================================

    ["A shift register feeds its outputs back into the device to generate a particular repeating pattern. What type of circuit is described?",["Demultiplexer","Multiplexer","Counter","Memory unit"],2,"Basic Types of Shift Registers – page 2."],

    ["A counter connects the serial output of its last flip-flop back to the serial input of its first flip-flop. What type of counter is this?",["Ring counter","Johnson counter","Binary decoder","Parallel counter"],0,"Common Types of Counters – page 2."],

    ["Which alternative name is used for a ring counter in the handout?",["Twisted-ring counter","Parallel counter","Binary counter","Re-circulating shift register"],3,"Common Types of Counters – page 2."],

    ["A counter connects the inverted output of its last flip-flop to the input of its first flip-flop. Which counter is being described?",["Ring counter","Johnson counter","Synchronous counter","Decade counter"],1,"Common Types of Counters – page 2."],

    ["Which alternative name is associated with a Johnson counter?",["Re-circulating shift register","Binary counter","Twisted-ring counter","Parallel counter"],2,"Common Types of Counters – page 2."],

    ["What is the main structural difference between a ring counter and a Johnson counter?",["The Johnson counter feeds back the inverted output of the last flip-flop","The ring counter has no flip-flops","The Johnson counter does not use feedback","The ring counter uses parallel inputs only"],0,"Common Types of Counters – page 2."],


    // ==========================================
    // PART 5: MEMORY
    // ==========================================

    ["A computer component consists of multiple cells that can store a large quantity of binary information. What is this component?",["Multiplexer","Counter","Shift register","Memory unit"],3,"Memory – page 2."],

    ["Information received from an input device is temporarily stored before being transferred to an output device. Which computer component performs this role?",["Demultiplexer","Memory","Decoder","Clock generator"],1,"Memory – page 2."],

    ["A computer needs a memory type that stores binary information for later use and allows information to be written and read. Which type is appropriate?",["ROM","EPROM","RAM","PROM"],2,"Types of Memories – page 2."],

    ["A memory operation transfers information out of a memory unit. What is this operation called?",["Read operation","Write operation","Refresh operation","Erase operation"],0,"Types of Memories – page 2."],

    ["A processor stores new information into a memory location. Which operation is being performed?",["Read operation","Refresh operation","Erase operation","Write operation"],3,"Types of Memories – page 2."],

    ["A memory chip is programmed with specific information during manufacturing and is designed to perform only read operations. Which memory type is described?",["SRAM","ROM","DRAM","Flash memory"],1,"Types of Memories – page 2."],

    ["Which alternative term is associated with read-only memory in the handout?",["Volatile memory","Dynamic memory","Firmware","Cache memory"],2,"Types of Memories – page 2."],

    ["A memory circuit stores binary information using latches and maintains its stored data as long as electrical power is supplied. Which type of RAM is this?",["SRAM","DRAM","ROM","EPROM"],0,"Types of RAM – page 2."],

    ["A computer requires memory with shorter read and write cycles and a relatively straightforward design. Which type of RAM matches these characteristics?",["DRAM","ROM","PROM","SRAM"],3,"Types of RAM – page 2."],

    ["A memory circuit stores information as electrical charges on capacitors and requires periodic refreshing. Which memory type is being used?",["SRAM","DRAM","ROM","EEPROM"],1,"Types of RAM – page 2."],

    ["Which type of RAM is described as having a larger storage capacity and lower power consumption in the handout?",["SRAM","PROM","DRAM","EPROM"],2,"Types of RAM – page 2."],

    ["A memory chip must periodically restore its stored information to maintain valid data. Which memory technology requires this process?",["DRAM","SRAM","PROM","ROM"],0,"Types of RAM – page 2."],


    // ==========================================
    // PART 6: ROM AND HYBRID MEMORY
    // ==========================================

    ["A memory chip can be erased using ultraviolet light, allowing its stored program to be changed afterward. Which type of memory is this?",["PROM","EEPROM","SRAM","EPROM"],3,"Types of ROM – page 3."],

    ["A manufacturer programs a memory chip using special programming equipment. Once programmed, the stored information cannot be erased or altered. Which type is described?",["EPROM","PROM","EEPROM","DRAM"],1,"Types of ROM – page 3."],

    ["Which method is specifically used to erase the stored program from an EPROM chip?",["Electrical current","Magnetic exposure","Ultraviolet light","Mechanical switching"],2,"Types of ROM – page 3."],

    ["A memory technology allows stored information to be erased and rewritten electrically. Which memory type is being described?",["EEPROM","EPROM","PROM","SRAM"],0,"Types of Hybrid Memory – page 3."],

    ["Which characteristic makes EEPROM different from a memory type that can only be erased using ultraviolet light?",["It cannot be reprogrammed","It stores data using magnetic particles","It must be refreshed periodically","It can be electrically erased and reprogrammed"],3,"Types of Hybrid Memory – page 3."],

    ["A storage device uses a modern form of EEPROM that can be erased and rewritten faster than ordinary EEPROM. Which technology is this?",["PROM","Flash memory","SRAM","DRAM"],1,"Types of Hybrid Memory – page 3."],

    ["Which technology is commonly associated with USB flash drives according to the handout?",["EPROM","DRAM","NAND flash memory","SRAM"],2,"Types of Hybrid Memory – page 3."],

    ["A memory technology is selected because of its physical durability, endurance, and efficient use of silicon chip area. Which technology best matches this description?",["Flash memory","PROM","DRAM","Ring memory"],0,"Types of Hybrid Memory – page 3."],

    ["Which memory technology is identified as nonvolatile and offers programming flexibility similar to RAM?",["SRAM","DRAM","PROM","EEPROM"],3,"Types of Hybrid Memory – page 3."],

    ["A technician needs to modify a program stored in a memory device using a manual programming unit. Which memory technology supports this flexibility?",["PROM","EEPROM","SRAM","DRAM"],1,"Types of Hybrid Memory – page 3."],

    ["Which statement correctly distinguishes RAM from ROM based on the handout?",["RAM is programmed only during manufacturing","ROM requires periodic refreshing","RAM supports read and write operations, while ROM performs only read operations","ROM stores data using capacitors"],2,"Types of Memories – page 2."],

    ["A computer uses memory that retains its stored information even when power is removed. Which general memory characteristic does this describe?",["Nonvolatile memory","Volatile memory","Dynamic refreshing","Sequential access"],0,"Types of Hybrid Memory – page 3."]

  ]
});