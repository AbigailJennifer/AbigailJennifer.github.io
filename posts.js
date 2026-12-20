/* Add new posts at the TOP of this list. Dates are YYYY-MM-DD (shown as 18 November 2026).
   img: banner image path. toc:false hides the Contents tab. Tags must match research.html slugs. */

/* CB(text, label) makes a copy-paste box for commands, outputs and scripts.
   Write the text exactly as it should be copied; characters like < and > are handled for you. */
function CB(t,label){
 return '<pre class="code" data-label="'+(label||'Code')+'"><code>'+t.replace(/^\n/,'').replace(/\s+$/,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')+'</code></pre>';
}

/* TB(headers, rows, wrap) makes a table that matches the site in light and dark mode.
   headers: array of strings; rows: array of arrays (cells may contain HTML such as <code>).
   Cells never break mid-entry (nowrap) and the table scrolls sideways on narrow screens;
   pass wrap=true to let long text cells wrap instead. */
function TB(h,rows,wrap){
 var b='border:1px solid rgba(128,128,128,.4);padding:6px 12px;text-align:left;'+(wrap?'':'white-space:nowrap;');
 var s='<div style="overflow-x:auto;max-width:100%;margin:1em 0"><table style="border-collapse:collapse;width:auto">';
 s+='<thead><tr>'+h.map(function(x){return '<th style="'+b+'background:rgba(128,128,128,.15)">'+x+'</th>';}).join('')+'</tr></thead><tbody>';
 s+=rows.map(function(r){return '<tr>'+r.map(function(x){return '<td style="'+b+'">'+x+'</td>';}).join('')+'</tr>';}).join('');
 return s+'</tbody></table></div>';
}

window.POSTS=[
{id:"welcome",img:"images/blog/welcome.png",date:"2026-11-04",
 title:"Welcome to my Open Notebook: Why this Blog Exists",
 sub:"A home for my inputs, outputs, their interpretations and general discussions",
 tags:[],toc:false,
 body:'<p>Welcome. This page keeps my work in one place: the calculations I run, the inputs I write, the outputs and spectra that come out of them, and the notes I make along the way.</p>'+
 '<h2>Why I made it</h2><p>Research on heavy elements involves many small decisions that rarely reach a paper: which active space I tried, why a calculation did not converge, how a spectrum was broadened. Writing these down helps me repeat my own work and, I hope, helps students who are starting on similar problems.</p><p>This space will also hold tutorials on the software I use, written from my own experience with OpenMolcas, ORCA and NWChem. Manuals explain what each keyword does, but they rarely show how the keywords fit together for a real problem, so I will try to fill that gap with working examples. Alongside these, there will be general discussions on choosing methods and interpreting results.</p>'+
 '<h2>What you will find here</h2><ul><li><b>Inputs:</b> annotated examples of how a calculation is set up.</li><li><b>Outputs:</b> results, spectra and the plots made from them.</li><li><b>Notes:</b> what worked, what failed and what I would do differently.</li></ul><p>Every post carries tags that match the topics on my research page, so a tag there leads you to the related posts here.</p>'+
'<h2>A note on images</h2><p>Most of the images on this blog and on my research page are AI-generated. They are there to illustrate, not to present data. The graphical abstracts that accompany my publications are the exception: I created those from scratch myself.</p>'+
'<h2>A last word</h2><p>I will keep adding posts to this notebook alongside my research, and there is more to come. These are my own working notes, so I would be glad to hear your comments and questions.</p>'},

{id:"cluster-hardware-memory",img:"images/blog/cluster-hardware.png",date:"2026-11-07",
 title:"Understanding Cluster Hardware and Memory Allocations for Calculations on OpenMolcas, NWChem, Gaussian, and ORCA",
 sub:"A beginner-friendly guide to nodes, cores and memory, and how four quantum chemistry programs use them",
 tags:["computational-chemistry","hardware","memory","orca","nwchem","gaussian","openmolcas"],toc:true,
 body:
 '<p>The first time I submitted a calculation to a cluster, I had no idea what “nodes,” “cores,” or “memory per CPU” really meant. I copied a job script from a senior colleague, changed the input file, and hoped for the best. Sometimes it ran. Sometimes it died with a cryptic out-of-memory message after two days in the queue. If that sounds familiar, this post is for you.</p>'+
 '<p>We will start from the very basics of cluster hardware, then look at how four popular quantum chemistry programs (OpenMolcas, NWChem, Gaussian and ORCA) each treat processors and memory, and finally put together some rules of thumb for choosing memory.</p>'+

 '<h2>1. What is a computing cluster?</h2>'+
 '<p>Instead of one computer on your desk, a computing cluster is access to dozens or hundreds of machines, each far more capable than a laptop. A single DFT or multireference calculation on a heavy-element complex can need hundreds of gigabytes of memory and days of computing time on a laptop, which typically has 8 to 16 GB of memory, while a cluster lets you borrow a large machine with more memory for such large computations.</p>'+
 '<p>A cluster has 4 parts:</p>'+
 '<ol type="a">'+
 '<li><b>Login node:</b> the machine you connect to (usually through SSH). It is used to edit files, prepare inputs, and submit jobs. Never run heavy calculations here, because every user shares it and one big job slows everyone down.</li>'+
 '<li><b>Scheduler:</b> the job manager (commonly SLURM, PBS or SGE). You submit a job script stating how many cores, how much memory and how much time you need. The scheduler places your job in a queue and starts it when suitable resources are free.</li>'+
 '<li><b>Compute nodes:</b> the machines that actually run your calculation. You normally don’t log in to them directly, the scheduler sends your job there.</li>'+
 '<li><b>Shared storage:</b> your home directory, visible from every node, along with a scratch area for the large temporary files that quantum chemistry programs write.</li>'+
 '</ol>'+

 '<h2>2. The vocabulary: node, processor, core, memory</h2>'+
 '<p>Think of a cluster as a research building.</p>'+
 '<ul>'+
 '<li><b>Node:</b> one complete computer inside the cluster, like one lab in the building. It has its own processors, its own memory, and (usually) its own local disk. A cluster may have tens or hundreds of nodes.</li>'+
 '<li><b>Processor (CPU, or socket):</b> the physical chip. Most compute nodes have two sockets, so two processors per node.</li>'+
 '<li><b>Core:</b> a single processor may contain 16, 32 or 64 cores. Each core can run one calculation task at a time. When people say “I used 16 processors,” they usually mean 16 cores.</li>'+
 '<li><b>Thread:</b> a lighter unit of work that a core can handle. Hyper-threading lets one core appear as two threads. For quantum chemistry, we normally count cores, not threads.</li>'+
 '<li><b>Memory (RAM):</b> the fast working space of the node. It holds the wavefunction, integrals, matrices and everything the program needs right now. It is shared by all cores in that node.</li>'+
 '<li><b>Disk / scratch:</b> slower storage for large temporary files (integrals, checkpoint files, read-write files). Programs use it when memory is not enough.</li>'+
 '</ul>'+
 '<p>The analogy: a node is a lab, cores are the researchers working in it, and memory is the shared bench space. More researchers can work faster, but only if there is enough bench space for all of them, and only if the work can actually be divided.</p>'+

 '<h2>3. Reading your node’s memory: An example</h2>'+
 '<p>Before choosing memory, find out what your compute node actually has. On a SLURM cluster, run:</p>'+
 CB(`sinfo -N -o "%N %X %Y %Z %c %m"`,'Command')+
 '<p>This cluster prints:</p>'+
 CB(`NODELIST SOCKETS CORES THREADS CPUS MEMORY
node1 2 28 1 56 515101
node1 2 28 1 56 515101
node1 2 28 1 56 515101
node1 2 28 1 56 515101
node2 2 28 1 56 515101
node2 2 28 1 56 515101
node2 2 28 1 56 515101
node2 2 28 1 56 515101
node3 2 28 1 56 515101
node3 2 28 1 56 515101
node3 2 28 1 56 515101
node3 2 28 1 56 515101
node4 2 28 1 56 515101
node4 2 28 1 56 515101
node4 2 28 1 56 515101
node4 2 28 1 56 515101
node5 2 56 1 112 1031230
node5 2 56 1 112 1031230
node6 2 56 1 112 1031230
node6 2 56 1 112 1031230
node7 2 56 1 112 1031230
node7 2 56 1 112 1031230
node8 2 56 1 112 1031230
node8 2 56 1 112 1031230
node9 2 56 1 112 1031230
node9 2 56 1 112 1031230
node10 2 56 1 112 1031230
node10 2 56 1 112 1031230
node11 2 56 1 112 1031230
node12 2 56 1 112 1031230`,'Output')+
 '<p><code>SOCKETS</code> is the number of processors in the node. <code>CORES</code> is the number of cores per socket, not the total. <code>THREADS</code> is the number of threads per core. <code>CPUS</code> is the total number of cores in the node (<code>SOCKETS</code> × <code>CORES</code> × <code>THREADS</code>). <code>MEMORY</code> is the memory of the whole node in MB. A node name that appears several times is not several machines: <code>sinfo -N</code> prints one line for every queue (partition) the node belongs to. So there are two kinds of compute nodes here: <code>node1</code> to <code>node4</code> with 56 cores each, and <code>node5</code> to <code>node12</code> with 112 cores each.</p>'+
 '<p><b>How to assign cores.</b> The number of cores you request for a particular job cannot be larger than <code>CPUS</code> of one node (i.e., 56 or 112), and the memory your job can use is (number of cores) × (memory per core), up to the <code>MEMORY</code> of the node (i.e., 503 or 1007 GiB). In the job script, <code>#SBATCH --ntasks=</code> sets the number of cores and <code>#SBATCH --mem=</code> sets the total memory.</p>'+
 '<p><b>How the memory is calculated.</b> The memory per core is the node’s <code>MEMORY</code> divided by its <code>CPUS</code> (a sharing figure). Divide the result by 1024 to convert MB to GiB. On both kinds of nodes here, this works out to about 9 GiB per core.</p>'+
 '<ul>'+
 '<li><code>node1</code> to <code>node4</code>: 515,101 MB (503 GiB) ÷ 56 cores = 9,198 MB (8.98 GiB) per core, so about 9 GiB per core.</li>'+
 '<li><code>node5</code> to <code>node12</code>: 1,031,230 MB (1007 GiB) ÷ 112 cores = 9,207 MB (8.99 GiB) per core, so about 9 GiB per core.</li>'+
 '</ul>'+
 '<p>It is important to note that this 9 GiB (memory) per core is not a limit of the core itself. Memory is attached to the node, not to individual cores (in other words, all cores in a node can read and write all of the node’s RAM). Hence, if your calculation needs more memory than its cores’ share (about 9 GiB per core), you do not need extra cores to get it: ask for the memory directly with <code>--mem</code>. For example, <code>--ntasks=4</code> with <code>--mem=100G</code> gives you 4 cores and 100 GiB, far more than the 36 GiB (4 × 9 GiB) the cores alone would suggest. Just keep the total within the node’s memory (i.e., 503 GiB or 1007 GiB).</p>'+
 '<p><b>NOTE:</b> Memory can be allocated in “total” or “per core” in the script. Ensure the appropriate notation for the program and calculate memory based on it.</p>'+
 '<p>Forgetting this is the most common reason for out-of-memory crashes.</p>'+
 '<p>The login node is a separate machine, with its own memory and disks. To check its memory, run:</p>'+
 CB(`free -h`,'Command')+
 '<p>Here is the output from a node I looked at:</p>'+
 CB(`               total        used        free      shared  buff/cache   available
Mem:           251Gi        10Gi       9.6Gi       2.6Gi       236Gi       241Gi
Swap:           63Gi       2.7Gi        61Gi`,'Output')+
 '<p>The important ones are:</p>'+
 '<ul>'+
 '<li><code>total</code> (251 GiB): the physical RAM installed. This is a “256 GiB” node (the difference is the GB versus GiB unit, i.e., 1 GiB = 1,073,741,824 bytes, whereas GB strictly means 1,000,000,000 bytes, so 1 GiB is about 1.07 GB). A few GiB are reserved by the system itself (for the operating system kernel, firmware, and hardware), which is why 251 is shown and not 256.</li>'+
 '<li><code>available</code> (241 GiB): this is the column that matters. It is the memory you can realistically use for all your jobs.</li>'+
 '</ul>'+
 '<p>On a shared node, remember that other users’ jobs may also be running, so “available” can shrink. On a cluster with a scheduler, you request memory through the job script and the scheduler protects that amount for you.</p>'+
 '<p>A full disk can also stop a job, so check storage too. Memory and disk are different things, and <code>df -h</code> shows the disk.</p>'+
 CB(`df -h`,'Command')+
 '<p>Only a few lines of its output matter:</p>'+
 CB(`Filesystem      Size  Used Avail Use% Mounted on
/dev/sda4       825G  425G  401G  52% /
/dev/sdb1        50T   21T   30T  42% /scratch
/dev/sdb2        22T  4.4T   18T  20% /home`,'Output')+
 '<p>The last column shows where each disk appears. <code>/home</code> holds your inputs and final results, and <code>/scratch</code> is the much larger space for the temporary files programs write while they run. The root disk <code>/</code> belongs to the login node itself, so keep calculations off it. Lines starting with <code>tmpfs</code> live in memory and can be ignored. Some clusters set quotas or clear <code>/scratch</code> automatically, so check the rules before you leave files there.</p>'+
 '<p>How many cores does the login node have? Check with <code>nproc</code> or <code>lscpu</code>. On the same node, <code>lscpu</code> reports:</p>'+
 CB(`Model name:          Intel(R) Xeon(R) Silver 4316 CPU @ 2.30GHz
CPU(s):              40
Thread(s) per core:  1
Core(s) per socket:  20
Socket(s):           2`,'Output')+
 '<p>So 2 sockets × 20 cores per socket = 40 cores. This is the login node, so it’s only for editing and submitting (maybe for very small jobs like plotting or small Python codes for post-calculation processing of output).</p>'+

 '<h2>4. Should I increase memory or cores for effective calculations?</h2>'+
 '<p>These are two separate things depending on the module of the program to consider for every calculation:</p>'+
 '<ul>'+
 '<li>More cores make a calculation faster, but only if the program can split its work among them.</li>'+
 '<li>More memory lets a calculation run without slow use of the disk. Beyond what the calculation needs, extra memory does not make it faster.</li>'+
 '</ul>'+
 '<p>The need for cores and the need for memory are independent. A program may scale beautifully across 64 cores and need little memory (a DFT single point on a small molecule), or it may use only a few cores but demand a huge amount of memory (a large active-space multireference calculation).</p>'+
 '<p><b>Serial:</b> the calculation runs on one core, one step after another. Extra cores are of no use here, so the only thing you can usefully increase is the memory. Many modules of programs such as OpenMolcas run serially unless the program was built and started for parallel use.</p>'+
 '<p><b>Parallel:</b> the calculation is split into pieces that run on several cores at the same time, which is what makes it faster. Programs such as ORCA, NWChem, and Gaussian can run in parallel. The memory can be shared or divided. With shared memory, all cores work on the same data, so you ask for one total for the whole job (Gaussian). With divided memory, each core keeps its own working data, so you ask for an amount per core and the total is that amount × the number of cores (ORCA and NWChem).</p>'+

 '<h2>5. Program by program</h2>'+
 '<h3>ORCA: the well-parallelized one</h3>'+
 '<p>ORCA is built around MPI parallelism and scales well for most of its common workloads: DFT, Hartree-Fock, RI approximations, TD-DFT and coupled-cluster-type methods like DLPNO. Using 16 to 32 cores on a single node is routine, and large jobs can use more.</p>'+
 '<p>You control it with two keywords:</p>'+
 CB(`%pal nprocs 16 end
%maxcore 4000`,'ORCA input')+
 '<ul>'+
 '<li><code>nprocs</code> is the number of cores (MPI processes).</li>'+
 '<li><code>%maxcore</code> is the memory per core, in MB.</li>'+
 '<li>Total memory = <code>nprocs</code> × <code>%maxcore</code> = 16 × 4000 MB = 64 GB.</li>'+
 '</ul>'+
 '<p>One thing to watch: <code>%maxcore</code> is a target, not a hard wall. ORCA can use more than this in some steps. A common recommendation is to set <code>%maxcore</code> to roughly 70 to 80% of the memory available per core and leave the rest as a safety margin. Also, for parallel runs, ORCA must be called with its full path (for example <code>/path/to/orca input.inp &gt; output.out</code>), because it launches MPI internally.</p>'+

 '<h3>OpenMolcas: memory first, parallelism second</h3>'+
 '<p>OpenMolcas does not have parallelism across cores for all its modules. It is a multiconfigurational program, designed for CASSCF, RASSCF, CASPT2, RASSI and related methods. Only certain modules are currently parallel (i.e., <code>gateway</code>, <code>seward</code>, <code>scf</code>, <code>rasscf</code>, <code>caspt2</code>) and within these, the parallel behaviour depends on how your OpenMolcas was compiled (an MPI-enabled build with Global Arrays is needed for real multi-process parallelism). In practice, this means that, beyond a modest number of cores, adding more cores often gives little or no speedup for typical calculations. This matches what many of us see: the calculation finishes when it finishes, no matter how many cores you throw at it.</p>'+
 '<p>What does matter is memory:</p>'+
 CB(`export MOLCAS_MEM=20000     # in MB, per process
export MOLCAS_DISK=...      # scratch limit, if you wish
export MOLCAS_WORKDIR=/path/to/scratch`,'OpenMolcas environment')+
 '<ul>'+
 '<li><code>MOLCAS_MEM</code> sets the memory (in MB) available to the work arrays of each process.</li>'+
 '<li>Large active spaces, big basis sets with relativistic treatment (Douglas-Kroll or X2C), and spin-orbit RASSI all benefit from more memory.</li>'+
 '<li>If memory is too small, OpenMolcas often falls back to the disk, which is slower, or the job fails.</li>'+
 '<li>Leave headroom: the actual footprint can slightly exceed <code>MOLCAS_MEM</code>, so I set it to around 80 to 90% of what I requested from the scheduler.</li>'+
 '</ul>'+
 '<p>So for OpenMolcas, the practical strategy is: request few cores, request a lot of memory, and give it fast scratch space. Asking for 32 cores on a 251 GiB node while running a mostly serial module wastes cores that other people could use.</p>'+

 '<h3>Gaussian: shared memory, one node</h3>'+
 '<p>Gaussian’s standard parallel model is shared-memory (threads within one node). Multi-node runs require the separate Linda add-on. You set both resources in the input file’s header:</p>'+
 CB(`%nprocshared=16
%mem=64GB
%chk=job.chk`,'Gaussian input')+
 '<ul>'+
 '<li><code>%nprocshared</code> is the number of cores on the node.</li>'+
 '<li><code>%mem</code> is the total memory for the job, not per core. This is the opposite convention from ORCA’s <code>%maxcore</code>.</li>'+
 '<li>The default memory is quite small, so jobs run without a <code>%mem</code> line are often slower than they should be, or fail on larger systems.</li>'+
 '<li>Leave around 10 to 20% of the node’s memory free. Gaussian can use somewhat more than <code>%mem</code> in some steps.</li>'+
 '</ul>'+
 '<p>Gaussian also writes large temporary files (the read-write file, or <code>.rwf</code>) to scratch, so make sure your scratch space is generous. Frequency calculations and large-basis jobs can produce very big scratch files.</p>'+

 '<h3>NWChem: memory per process, and it adds up fast</h3>'+
 '<p>NWChem is MPI-based (using Global Arrays) and was designed for large-scale parallel runs, so it can scale across many cores and nodes. Memory is set with the <code>memory</code> directive in the input file:</p>'+
 CB(`memory total 2000 mb`,'NWChem input')+
 '<p>or in detail:</p>'+
 CB(`memory heap 200 mb stack 1000 mb global 800 mb`,'NWChem input')+
 '<p>Here’s the catch: this is per process (per MPI rank). If you launch 32 processes, each with <code>memory total 2000 mb</code>, the job needs 32 × 2000 MB = 64 GB of node memory. People forget this all the time. Heap is memory for dynamically allocated local data, stack is for temporary local arrays used in calculations, and global is memory shared across processes through Global Arrays, which is where big distributed matrices live.</p>'+
 '<p>Run it with something like:</p>'+
 CB(`mpirun -np 32 nwchem input.nw`,'Command')+
 '<p>If you see errors about <code>ga_create failed</code> or insufficient memory, increase <code>global</code> or the total, or reduce the number of processes per node so that each gets more memory.</p>'+

 '<h2>6. How to choose memory</h2>'+
 '<ol>'+
 '<li><b>Know your node.</b> Run <code>sinfo</code> to see total memory and cores across the compute node. Calculate to know the approximate memory per core.</li>'+
 '<li><b>Leave headroom.</b> Avoid requesting 100% of the node. Keep 10 to 20% for the operating system and the program’s overhead.</li>'+
 '<li><b>Match the program’s convention.</b> Per core (ORCA), per process (OpenMolcas, NWChem), or total (Gaussian). Write the total on paper before submitting.</li>'+
 '<li><b>Make the scheduler and the input agree.</b> If your SLURM script asks for 64 GB but your input asks for 80 GB, the scheduler may kill the job. Always ask the scheduler for slightly more than the input requests.</li>'+
 '<li><b>Start small and check.</b> Run a short test, then look at the actual usage (<code>seff &lt;jobid&gt;</code> or <code>sacct</code> on SLURM, or <code>top</code>/<code>htop</code>). Adjust for the production run.</li>'+
 '<li><b>More is not always faster.</b> Extra cores with too little memory per core cause crashes. Extra memory beyond what the method needs gives no speedup. Do not hog resources that other users are waiting for.</li>'+
 '</ol>'+

 '<h3>A sample SLURM script (ORCA)</h3>'+
 CB(`#!/bin/bash
#SBATCH --job-name=orca_test
#SBATCH --nodes=1
#SBATCH --ntasks=16
#SBATCH --mem=72G
#SBATCH --time=24:00:00
# Input has: %pal nprocs 16 end and %maxcore 4000  (total 64 GB)
/path/to/orca input.inp > output.out`,'SLURM script')+
 '<p>Here the scheduler gets 72 GB, and ORCA is told to aim for 64 GB (16 × 4000 MB). The 8 GB difference is the safety margin.</p>'+

 '<h3>A sample SLURM script (OpenMolcas)</h3>'+
 CB(`#!/bin/bash
#SBATCH --job-name=molcas_test
#SBATCH --nodes=1
#SBATCH --ntasks=4
#SBATCH --mem=120G
#SBATCH --time=48:00:00
export MOLCAS_MEM=100000      # MB per process; keep the total within 120G
export MOLCAS_WORKDIR=$SCRATCH/molcas_$SLURM_JOB_ID
mkdir -p $MOLCAS_WORKDIR
pymolcas input.input -o output.out`,'SLURM script')+
 '<p><b>Note:</b> Adjust <code>MOLCAS_MEM</code> carefully if more than one process is really running.</p>'+

 '<h2>7. Final thoughts</h2>'+
 '<p>Choosing resources is less about memorizing numbers and more about understanding what your program does with them. Once you understand node, core, and memory, those differences make sense, and your jobs spend less time in the queue and more time finishing.</p>'+
 '<p>If you are just starting out or moving into a new cluster, spend time to know the node specifications, run <code>sinfo</code> once, and keep those numbers handy. They will save you many failed jobs.</p>'+
 '<p>Happy computing!</p>'},

{id:"symmetry-d2h",img:"images/blog/symmetry.png",date:"2026-11-14",
 title:"Symmetry Settings in Quantum Chemistry: Making the Most of D2h",
 sub:"What “full symmetry” means, why programs work in D2h, and a uranyl example in OpenMolcas and ORCA",
 tags:["computational-chemistry","openmolcas","orca","actinides","multireference","xas","spectroscopy","l-edge"],toc:true,
 body:
 '<p>Symmetry is one of the most useful tools in electronic structure calculations. Every orbital and state carries a symmetry label, so the results are easier to interpret and you can choose exactly which irrep to target. That control lets you reach a much wider range of electronic transitions than a calculation without symmetry can, and in some cases it also makes the calculation cheaper. This Open Notebook post explains what “full symmetry” means in practice, why programs such as ORCA and OpenMolcas work in D2h rather than in the true point group (D4h, Oh, D∞h …), and where symmetry contributes. The uranyl dication, UO₂²⁺, is used as a worked example in both programs.</p>'+

 '<h2>1. Why bother with symmetry?</h2>'+
 '<ul>'+
 '<li><b>Modest cost savings.</b> Integrals, Fock matrices and CI vectors become block diagonal by irreducible representation (irrep). For SCF and DFT, the gain is usually small, but the CI space of a CASSCF calculation shrinks noticeably when the active space is large.</li>'+
 '<li><b>Stability.</b> Orbitals and states are labelled by irrep, so the SCF/CASSCF cannot wander into a lower-symmetry solution unless you let it.</li>'+
 '<li><b>State control.</b> In multiconfigurational calculations, you can request “the lowest three ³Δg-type states” by choosing the irrep and spin, instead of hoping the right roots come out. Higher states of one irrep are not buried behind lower states of other irreps, so you can reach a wider energy range of the electronic spectrum than a no-symmetry calculation can, which would need many roots and suffers from root flipping and slow convergence.</li>'+
 '<li><b>Interpretation.</b> Orbital and state labels (σu, πg, δu, φu, Ag, B1u …) tell you immediately what an excitation is.</li>'+
 '</ul>'+
 '<p><b>The catch:</b> you must use the symmetry correctly (axis orientation, orbital counts per irrep, one irrep per state), and you must be aware of what the program does with degenerate pairs.</p>'+

 '<h2>2. Why D2h as “full symmetry”, and not D4h, Oh or D∞h?</h2>'+
 '<p>Because the programs can only use <b>abelian</b> point groups (i.e., two operations within the group commute, mathematically AB = BA). The true point group of a molecule (D∞h, D4h, Oh …) usually has degenerate irreps (E, T, Π, Δ …) of dimension two or more. Exploiting them needs non-abelian group theory for the integrals, orbitals and CI vectors. Most wavefunction codes, including ORCA and OpenMolcas, do not implement this (to my knowledge, a few programs, such as AMS-ADF, handle some non-abelian groups).</p>'+
 '<p>The standard solution is to work in the <b>largest abelian subgroup</b> of the true point group. For the molecules discussed here that is almost always <b>D2h</b>: eight operations (E, three C₂ axes, i, three mirror planes) and eight one-dimensional irreps, the biggest block-diagonalisation an abelian group can give:</p>'+
 '<p>Ag, B1g, B2g, B3g, Au, B1u, B2u, B3u.</p>'+
 '<p>Orbitals and states that are degenerate in the true group simply appear as pairs or triples of D2h irreps with identical energies. This is how the common point groups reduce:</p>'+
 TB(['True point group','Uranyl species','Abelian subgroup used','Degenerate irreps split as'],[
 ['D∞h','UO₂²⁺','D2h','Π → B2 + B3, Δ → Ag + B1 (g/u kept)'],
 ['D4h','[UO₂Cl₄]²⁻','D2h','Eg → B2g + B3g, Eu → B2u + B3u'],
 ['D5h','[UO₂(H₂O)₅]²⁺','C2v (or Cs)','E → two one-dimensional irreps']],true)+
 '<p>Two consequences are worth stating up front.</p>'+
 '<ol>'+
 '<li><b>“Full symmetry” means the highest abelian subgroup the program can use, not the true point group.</b> You cannot request D4h or Oh in ORCA or OpenMolcas. You give D2h (or let the program find it), and the higher symmetry survives only as degeneracies in the results.</li>'+
 '<li><b>D4h and Oh contain more than one D2h.</b> In D4h the C₂ axes can pass through the ligands or between them, giving two non-equivalent D2h subgroups with different orbital labels. Decide the orientation first and keep it the same for every state.</li>'+
 '</ol>'+
 '<p>Going lower than D2h (C2h, C2v, Cs, C1) is always possible, at the cost of larger blocks and less control. You do it on purpose when the molecule really has lower symmetry, or when you want to allow symmetry breaking.</p>'+

 '<h3>Correlation D∞h → D2h (molecular axis = z)</h3>'+
 TB(['D∞h','D2h components'],[
 ['Σg⁺','Ag'],['Σg⁻','B1g'],['Σu⁺','B1u'],['Σu⁻','Au'],
 ['Πg','B2g + B3g'],['Πu','B2u + B3u']])+
 TB(['D∞h','D2h components'],[
 ['Δg','Ag + B1g'],['Δu','Au + B1u'],
 ['Φg','B2g + B3g'],['Φu','B2u + B3u']])+
 '<p>The axis choice matters: <b>put the O–U–O axis along z</b>. With another orientation the labels in the table change, and so do the orbital counts you feed to the program.</p>'+

 '<h2>3. An example: Uranyl orbitals in D2h</h2>'+
 '<p>UO₂²⁺ is a closed-shell ¹Σg⁺ system (Ag in D2h) with formally U(VI), 5f⁰6d⁰. The valence picture:</p>'+
 '<ul>'+
 '<li><b>Bonding, O 2p-based (12 electrons):</b> σg (Ag), σu (B1u), πg (B2g + B3g), πu (B2u + B3u). Six orbitals, twelve electrons.</li>'+
 '<li><b>Non-bonding U 5f:</b> δu (B1u + Au) and φu (B2u + B3u). These form the low-lying virtual space, and the luminescent excited states are σu → 5fδ, 5fφ excitations.</li>'+
 '</ul>'+
 '<p>A convenient active space is therefore <b>CAS(12,10)</b>: the six bonding orbitals plus the four non-bonding 5f orbitals. Distributed over D2h irreps (z = molecular axis, textbook order) it looks like this:</p>'+
 TB(['Irrep','Ag','B1g','B2g','B3g','Au','B1u','B2u','B3u'],[
 ['Active orbitals','1','0','1','1','1','2','2','2']])+
 '<p>The orbitals are: Ag = σg; B1u = σu and 5fδ; Au = 5fδ; B2g, B3g = πg; B2u, B3u = πu and 5fφ.</p>'+
 '<p>Similarly, the excited states follow from irrep products. σu (B1u) → 5fδ (B1u, Au) gives Ag and B1g, which are the two components of Δg; σu → 5fφ (B3u, B2u) gives B2g and B3g, the two components of Φg. So if you want the lowest ³Δg and ³Φg states you run four irreps (Ag, B1g, B2g, B3g) at triplet spin. These four are all gerade, so they are dipole forbidden from the Ag ground state, which is why uranyl luminescence is weak and long-lived. The bright, dipole-allowed states are the ungerade ones (B1u, B2u, B3u), which lie higher in energy.</p>'+
 '<p><b>Symmetry is also a trap if used blindly.</b> A molecule with a degenerate ground state (Jahn–Teller or Renner–Teller cases) forced into a high-symmetry subgroup converges to a saddle point or an averaged state. For such cases lower the symmetry and compare.</p>'+
 '<p>With that background, the next two sections set up the same uranyl calculation in OpenMolcas and in ORCA.</p>'+

 '<h2>4. OpenMolcas</h2>'+
 '<p>OpenMolcas makes symmetry very explicit, which is both its strength and the main source of user error.</p>'+
 '<h3>Geometry</h3>'+
 '<p>Use a linear geometry along z (the U=O distance of about 1.70 Å is typical for the free ion; use your optimised value). Save the following as <code>uo2.xyz</code>:</p>'+
 CB(`3
UO2(2+)
U   0.000000   0.000000   0.000000
O   0.000000   0.000000   1.700000
O   0.000000   0.000000  -1.700000`,'XYZ file (uo2.xyz)')+

 '<h3>Symmetry keywords</h3>'+
 '<p>In <code>&amp;GATEWAY</code> you can either let the program find the highest abelian subgroup with <code style="white-space:nowrap">Group = Full</code>, or request D2h explicitly by listing three reflections as generators, <code style="white-space:nowrap">Symmetry = x y z</code>. I prefer the explicit form when the orientation matters, because nothing is left for the program to choose:</p>'+
 TB(['Keyword (in <code>&amp;GATEWAY</code>)','What it does'],[
 ['<code style="white-space:nowrap">Group = Full</code>','Program finds the highest abelian subgroup itself'],
 ['<code style="white-space:nowrap">Symmetry = x y z</code>','Three reflection generators: explicit D2h, orientation fixed by you']])+

 '<h3>Irrep ordering in OpenMolcas</h3>'+
 '<p>This is the part that trips people up. OpenMolcas does <b>not</b> list irreps in the textbook order. For D2h the order is:</p>'+
 TB(['Index','1','2','3','4','5','6','7','8'],[
 ['Irrep','Ag','B3u','B2u','B1g','B1u','B2g','B3g','Au']])+
 '<p>Every per-irrep list (<code>Occupied</code>, <code>Inactive</code>, <code>Ras2</code>, …) uses this order, and the <code>Symmetry</code> keyword in <code>&amp;RASSCF</code> is the index from this table (Ag = 1, B1g = 4, B2g = 6, B3g = 7).</p>'+

 '<h3>Counting orbitals</h3>'+
 '<p>To fill in <code>Inactive</code> you need the doubly occupied orbitals. Treating U as a Rn-like core plus the O 1s and 2s combinations as inactive, the count per irrep (in textbook order) is:</p>'+
 TB(['Irrep','Ag','B1g','B2g','B3g','Au','B1u','B2u','B3u','Total'],[
 ['Inactive','14','3','3','3','1','9','7','7','47']])+
 '<p>In OpenMolcas order this is <code style="white-space:nowrap">14 7 7 3 9 3 3 1</code>. Adding the six occupied bonding orbitals gives 53 occupied orbitals (106 electrons), distributed as <code style="white-space:nowrap">15 8 8 3 10 4 4 1</code> for the SCF <code>Occupied</code> keyword. These numbers assume all semicore shells (5s, 5p, 5d, 4f, 6s, 6p) are kept as inactive orbitals and that the SCF converges to the expected configuration. <b>Always check the orbital irrep occupations printed by <code>&amp;SCF</code> before further calculations;</b> if you freeze core orbitals, adjust accordingly.</p>'+

 '<h3>Input: SCF and ground-state CASSCF</h3>'+
 CB(`&GATEWAY
 Coord = uo2.xyz
 Basis = ANO-RCC-VTZP
 Group = Full
 RICD
&SEWARD
 Douglas-Kroll
&SCF
 Charge = 2
 Occupied = 15 8 8 3 10 4 4 1
&RASSCF
 Charge = 2
 Spin = 1
 Symmetry = 1
 Nactel = 12 0 0
 Inactive = 14 7 7 3 9 3 3 1
 Ras2 = 1 2 2 0 2 1 1 1
 CIRoot = 1 1 1`,'OpenMolcas input (SCF and ground-state RASSCF)')+
 '<p>If you use <code style="white-space:nowrap">Group = Full</code>, check the output to make sure the program found D2h with the orientation you expect; if it picked a different axis assignment, switch to explicit generators (<code style="white-space:nowrap">Symmetry = x y z</code>) and make sure the molecule lies along z.</p>'+

 '<h3>Excited states: one RASSCF per irrep, then RASSI</h3>'+
 '<p>For the lowest triplets of Δg and Φg, run <code>&amp;RASSCF</code> separately for each irrep and combine with <code>&amp;RASSI</code> to include spin-orbit coupling. Schematically, for the B2g component:</p>'+
 CB(`&RASSCF
 Charge = 2
 Spin = 3
 Symmetry = 6
 Nactel = 12 0 0
 Inactive = 14 7 7 3 9 3 3 1
 Ras2 = 1 2 2 0 2 1 1 1
 CIRoot = 2 2 1`,'OpenMolcas input (triplet RASSCF, B2g)')+
 '<p>Repeat with <code style="white-space:nowrap">Symmetry = 1</code> (Ag), <code>4</code> (B1g) and <code>7</code> (B3g). Save the <code>JobIph</code> files under distinct names and feed them to <code>&amp;RASSI</code> with <code>SpinOrbit</code>, adding the SO-CASSCF ground-state <code>JobIph</code>. Since orbitals are optimised separately for each irrep and root set, RASSI will handle the non-orthogonality.</p>'+

 '<h2>5. ORCA</h2>'+
 '<p>ORCA also detects the point group and uses the abelian subgroup, but it is far more automatic and gives you less direct control than OpenMolcas. Unlike OpenMolcas, ORCA follows the textbook (Mulliken) order for D2h: Ag, B1g, B2g, B3g, Au, B1u, B2u, B3u. The irrep index in the <code>%casscf</code> block counts from 0 for Ag in ORCA v6.1. The syntax below is a template. <b>Check the symmetry and CASSCF sections of the manual for your ORCA version,</b> since the details have changed between releases.</p>'+
 CB(`! DKH2 UseSym TightSCF
%basis
  NewGTO U "SARC-DKH-TZVP" end
  NewGTO O "DKH-def2-TZVP" end
end
%casscf
  nel    12
  norb   10
  irrep  0   # totally symmetric (Ag), required with UseSym
  mult   1
  nroots 1
end
* xyz 2 1
U   0.000000   0.000000   0.000000
O   0.000000   0.000000   1.700000
O   0.000000   0.000000  -1.700000
*`,'ORCA input (ground-state CASSCF)')+
 '<p>A few things are worth knowing in ORCA. Symmetry is switched on with the <code>UseSym</code> keyword (also available as <code style="white-space:nowrap">UseSym true</code> in the <code>%method</code> block), and the point group detection tolerance can be loosened with <code>SymThresh</code> if your coordinates have small numerical noise. ORCA may reorient the molecule into a standard frame, so check the printed orientation and the irrep labels of the orbitals before you interpret them in terms of σ, π, δ and φ. Active space selection is orbital-based rather than irrep-count-based: unlike OpenMolcas, you do not give “1 2 2 0 2 1 1 1”, but instead run an SCF, inspect the orbital energies and irreps, and pick the six bonding and four 5f orbitals by reordering them (for example with the <code>Rotate</code> option or a prepared orbital file with <code>MOInp</code>). CASSCF can then be run for a specific irrep and multiplicity using the <code>irrep</code> setting in the <code>%casscf</code> block. Spin–orbit coupling is handled afterwards, for instance through QDPT on top of the CASSCF states, so keep the state manifold for every irrep consistent.</p>'+

 '<h2>6. In short</h2>'+
 '<ul>'+
 '<li>D2h is the abelian subgroup that lets programs exploit the symmetry of linear (D∞h) and many high-symmetry molecules.</li>'+
 '<li>For uranyl, put the O–U–O axis on z and describe the valence space as σg, σu, πg, πu plus the 5fδ and 5fφ orbitals.</li>'+
 '<li>In OpenMolcas, you specify orbitals per irrep, in the order Ag, B3u, B2u, B1g, B1u, B2g, B3g, Au. Combine individual irreps through <code>RASSI</code>, along with SOC.</li>'+
 '<li>In ORCA, symmetry is more automatic, so verify the detected orientation and select the active orbitals by inspection. Irreps are combined by mentioning them as integers separated by a comma, along with respective multiplicities.</li>'+
 '<li>Treat each state irrep separately, then combine with spin-orbit coupling.</li>'+
 '</ul>'+
 '<p style="color:var(--muted,#6b7280);font-style:italic">Note: the orbital counts and input syntax are illustrative. Check them against your SCF output and the manual of your program version before running calculations.</p>'},

{id:"Relativistic Effects",img:"images/blog/relativistic.png",date:"2026-11-21",
 title:"Relativistic Effects: A Guide to Treating Fast Electrons in Heavy Atoms",
 sub:"Why electrons in heavy atoms behave differently, how scalar and spin-orbit effects are separated, and which Hamiltonians, keywords and basis sets to use in quantum softwares",
 tags:["computational-chemistry","orca","nwchem","gaussian","openmolcas","actinides","dft","multireference","periodic-trends","oxidation-states"],toc:true,
 body:
 '<p>As the atomic number increases, a quantum effect sets in, called the relativistic effect. This has implications that drive the chemistry of such elements. When running quantum calculations of systems containing atoms with significant relativistic effects, it is important to incorporate the effect for an accurate description of the system. This is an introductory post on relativistic effects with a compilation of how some software handles this effect.</p>'+

 '<h2>1. Relevance of relativistic effects in chemistry</h2>'+
 '<p>In light atoms, the electronic velocities are small relative to the speed of light, and the non-relativistic Schrödinger equation provides an adequate description. In heavy atoms, this approximation fails. The mean velocity of a 1s electron is approximately Z atomic units, and with c ≈ 137 a.u. the 1s electron of gold (Z = 79) attains roughly 0.58c. The resulting effects are of direct chemical significance:</p>'+
 '<ul>'+
 '<li>The colour of gold arises from relativistic contraction and stabilisation of the 6s orbital, together with expansion and destabilisation of the 5d shell, which shifts the 5d→6s absorption into the visible region.</li>'+
 '<li>The liquid state of mercury at room temperature is attributed to its contracted 6s² shell, which results in weak metal-metal bonding.</li>'+
 '<li>Relativistic effects on Pb contribute substantially to the cell voltage of the lead-acid battery.</li>'+
 '<li>Spin-orbit coupling (SOC) splits electronic states, governs phosphorescence and intersystem crossing, and determines the magnetic properties of lanthanide and actinide complexes.</li>'+
 '</ul>'+
 '<p>Relativistic effects may be classified into three groups:</p>'+
 '<ol>'+
 '<li><b>Scalar (spin-free) effects:</b> orbital contraction of s and p shells and expansion of d and f shells (the direct and indirect effects).</li>'+
 '<li><b>Spin-orbit effects:</b> splitting of l &gt; 0 shells into j = l ± 1/2 levels.</li>'+
 '<li><b>Spin-spin and Breit (magnetic) effects:</b> small, mainly relevant for very heavy or highly accurate work.</li>'+
 '</ol>'+

 '<h2>2. The Dirac equation and its terms</h2>'+
 '<p>The starting point is the one-electron Dirac equation in an external potential V (atomic units):</p>'+
 CB(`[ c (α·p) + β m c² + V ] ψ = E ψ`,'Equation: one-electron Dirac equation')+
 TB(['Symbol','Meaning'],[
 ['<code>c</code>','speed of light (≈ 137.036 a.u.)'],
 ['<code>p = −i∇</code>','momentum operator'],
 ['<code>m</code>','electron rest mass (= 1 a.u.)'],
 ['<code>V</code>','potential, e.g. the nuclear attraction −Z/r'],
 ['<code>α</code>','4×4 matrix built from the Pauli matrices σ: α = [[0, σ],[σ, 0]]'],
 ['<code>β</code>','4×4 matrix: β = [[I, 0],[0, −I]]'],
 ['<code>ψ</code>','four-component wavefunction (a spinor)']],true)+
 '<p>The wavefunction splits into a large component ψᴸ and a small component ψˢ (each with two spin components):</p>'+
 CB(`ψ = ( ψᴸ , ψˢ )`,'Equation: large and small components')+
 CB(`ψˢ = [ c (σ·p) / (2mc² + E − V) ] ψᴸ`,'Equation: small component')+
 '<p>The solutions come in two branches: positive-energy states (electrons, starting at +mc²) and negative-energy states (positrons, below −mc²). Variational calculations must avoid collapse into the negative-energy continuum, which is why basis sets need kinetic balance between large and small components.</p>'+
 '<p>For many-electron systems, one writes the Dirac-Coulomb Hamiltonian:</p>'+
 CB(`H = Σᵢ [ c αᵢ·pᵢ + (β−1) m c² + Vnuc(i) ] + Σᵢ<ⱼ 1/rᵢⱼ`,'Equation: Dirac-Coulomb Hamiltonian')+
 '<p>The two-electron term is still non-relativistic Coulomb repulsion. Improvements add the Gaunt (magnetic) interaction and the full Breit interaction (Gaunt plus retardation).</p>'+

 '<h3>Eliminating the small component</h3>'+
 '<p>If the small component is eliminated and the result expanded in 1/c², one obtains the Breit-Pauli Hamiltonian, whose three leading corrections are named and easy to interpret:</p>'+
 CB(`H_MV = −p⁴ / (8 c²)                      mass–velocity
H_D  = (π / 2c²) Z δ(r)                  Darwin (for a point nucleus)
H_SO = (1 / 2c²) (1/r)(dV/dr) L·S        spin–orbit`,'Equation: Breit-Pauli terms')+
 '<ul>'+
 '<li><b>Mass-velocity</b> accounts for the increase of electron mass at high speed. It lowers the energy of orbitals with density near the nucleus (s, p).</li>'+
 '<li><b>Darwin</b> accounts for the electron’s zitterbewegung smearing; it raises the energy of s-electrons and partly cancels mass-velocity.</li>'+
 '<li><b>Spin-orbit</b> couples the orbital angular momentum L to the spin S. It is the only one of the three that is not a scalar operator; the first two together make up the scalar relativistic part.</li>'+
 '</ul>'+
 '<p>The Breit-Pauli Hamiltonian is valid only for light atoms, being singular and non-variational. For heavier elements, exact two-component transformations are employed (see below).</p>'+

 '<h2>3. The two methods</h2>'+
 '<h3>3.1 Four-component (4c) methods</h3>'+
 '<p>These solve the Dirac-Coulomb (or Dirac-Coulomb-Gaunt/Breit) equations directly, with no approximation to the one-electron operator and spin-orbit included automatically. Hartree-Fock (HF), DFT, MP2, CC and CI are available in some codes.</p>'+
 '<ul>'+
 '<li><b>Pros:</b> most rigorous; no picture-change error; ideal for benchmarks, actinides, and properties near the nucleus.</li>'+
 '<li><b>Cons:</b> about 5-50× the cost of non-relativistic calculations, mainly from the (SS|SS) two-electron integrals, which are commonly approximated by a point-charge correction. Complex-valued or quaternion algebra is required.</li>'+
 '</ul>'+
 '<h3>3.2 Two-component (2c) methods</h3>'+
 '<p>These decouple the electrons from the positrons (by transformation or by regularisation), leaving a 2-component equation of the size of a non-relativistic problem. The main flavours are:</p>'+
 '<ul>'+
 '<li><b>ZORA</b> (Zeroth-Order Regular Approximation) and its infinite-order cousin <b>IORA</b>;</li>'+
 '<li><b>DKH</b> (Douglas-Kroll-Hess), usually truncated at second order (DKH2), sometimes to DKH3/4;</li>'+
 '<li><b>X2C</b> (exact two-component), which numerically reproduces the 4c one-electron spectrum;</li>'+
 '<li><b>Pauli-like / Breit-Pauli</b>, used only perturbatively.</li>'+
 '</ul>'+
 '<p>Each can be used in two ways:</p>'+
 '<ul>'+
 '<li><b>Scalar (spin-free):</b> keeps the mass–velocity and Darwin-type terms and drops spin-orbit coupling, so real arithmetic and ordinary spin orbitals can be used at a cost close to a non-relativistic calculation. Typical uses are geometries, thermochemistry and spectroscopy of main-group and 3d/4d systems.</li>'+
 '<li><b>Spin-orbit:</b> keeps the full two-component Hamiltonian, which gives j-dependent spinors, complex orbitals and Kramers symmetry. Examples are SO-ZORA (the spin–orbit form of ZORA, introduced by van Lenthe, Snijders and Baerends in 1996 and available in ADF), X2C with spin–orbit terms (X2C-SO) and DKH with spin–orbit operators (such as SO-DKH1 with mean-field two-electron terms). Typical uses are 5d/6d/4f/5f systems, the heavy p-block, phosphorescence, g-tensors and zero-field splitting.</li>'+
 '</ul>'+
 '<p>Spin-orbit operators often use the SOMF (spin–orbit mean-field) or AMFI (atomic mean-field integrals) approximation to avoid the expensive two-electron SOC integrals.</p>'+

 '<h2>4. Software, methods and keywords</h2>'+
 '<p>The following table summarises the relativistic capabilities of each package. Keyword syntax varies between program versions, and the manual of the version in use should be checked.</p>'+
 TB(['Package','Type of relativistic treatment'],[
 ['DIRAC','Full four-component (DC, Gaunt, Breit), plus X2C 2c'],
 ['ADF / AMS','Two-component ZORA (scalar &amp; SO), X2C'],
 ['NWChem','ZORA and DKH (scalar; limited SO), ECPs with SO'],
 ['PySCF','X2C (scalar and spinor), 4c Dirac-Hartree-Fock, ECPs'],
 ['OpenMolcas','DKH / X2C scalar; SO via AMFI and RASSI; AIMP/ECP'],
 ['ORCA','ZORA, DKH, X2C (scalar), SOC via SOMF in many modules, ECPs'],
 ['Gaussian','DKH2 (scalar), ECPs']],true)+

 '<h3>4.1 DIRAC (four-component)</h3>'+
 '<p>The reference code for molecular 4c calculations. Input is divided into <code>**</code> modules.</p>'+
 CB(`**DIRAC
.WAVE FUNCTION
**HAMILTONIAN
.GAUNT            # add Gaunt interaction (default is Dirac–Coulomb)
.SPINFREE         # spin-free Dirac Hamiltonian (Dyall); omit for SO
.X2C              # switch to two-component X2C
**WAVE FUNCTION
.SCF`,'DIRAC input')+
 '<p>Correlated methods (<code>.MP2</code>, <code>.CCSD</code>, <code>.FSCC</code>, <code>.KR CI</code>) and many properties are available. Default behaviour approximates the (SS|SS) integrals with a classical correction.</p>'+

 '<h3>4.2 AMS-ADF (two-component ZORA)</h3>'+
 '<p>ZORA is native to ADF and the all-electron Slater-type basis sets (e.g. TZ2P) are designed for it.</p>'+
 CB(`Relativity
  Level Scalar          # or Spin-Orbit, or None
  Formalism ZORA        # or X2C, RA-X2C, or Pauli
End`,'AMS/ADF input')+
 '<p><code>Level Spin-Orbit</code> yields a full SO-ZORA SCF in which the SOC is included variationally. Because SO-ZORA is built in, ADF is especially popular for heavy-element NMR, EPR and spectroscopy.</p>'+

 '<h3>4.3 NWChem</h3>'+
 '<p>NWChem includes ZORA and Douglas–Kroll in the <code>relativistic</code> block, with spin-orbit available through ECP and (in DFT) the ZORA spin-orbit option.</p>'+
 CB(`relativistic
  zora on              # scalar ZORA (also: zora:so for spin-orbit in DFT)
end`,'NWChem input (ZORA)')+
 CB(`relativistic
  douglas-kroll on     # DKH2; different orders by sub-keyword
end`,'NWChem input (Douglas-Kroll)')+
 '<p>For core-electron replacement use <code>ecp</code> / <code>so</code> keywords in the basis or ecp blocks.</p>'+

 '<h3>4.4 PySCF</h3>'+
 '<p>PySCF is a Python-based package that permits rapid testing of relativistic methods.</p>'+
 CB(`from pyscf import gto, scf
mol = gto.M(atom='Au 0 0 0; H 0 0 1.52', basis='unc-ano-rcc-dk', verbose=0)
mf = scf.RHF(mol).x2c()      # spin-free X2C1e (scalar, equals .sfx2c1e())
mf = scf.X2C(mol)            # spinor X2C including spin-orbit
mf = scf.DHF(mol)            # four-component Dirac–Hartree–Fock
mf.with_gaunt = True         # optionally add Gaunt (also .with_breit)
mol.ecp = 'def2-svp'         # ECP route instead`,'PySCF script')+
 '<p>One-electron SO integrals are available via <code>mol.intor(\'int1e_pnucxp\')</code>, and external packages add SOMF and SO-state interaction.</p>'+

 '<h3>4.5 OpenMolcas</h3>'+
 '<p>OpenMolcas treats scalar relativity in the Hamiltonian and SOC in a state-interaction step.</p>'+
 CB(`&GATEWAY
  Basis set = ANO-RCC-VTZP
  Douglas-Kroll           # DKH2 scalar (or RX2C for X2C)
  AMFI                    # atomic mean-field SO integrals
&SEWARD
&RASSCF ... 
&RASSI
  SPINORBIT
  SOCoupling
  1E-08                   # lower to 1E-05 in case of loop to construct a SO Hamiltonian 
  EJOB                    # use CASPT2 energies in the SO matrix`,'OpenMolcas input')+
 '<p>The workflow is: do a spin-free (scalar-relativistic) CASSCF/CASPT2 for several states, then diagonalise the SO Hamiltonian in that state basis (SO-RASSI). AIMP model potentials are also supported.</p>'+

 '<h3>4.6 ORCA</h3>'+
 '<p>Relativity is switched on from the simple input line. Use matching basis sets.</p>'+
 CB(`! ZORA ZORA-def2-TZVP          # scalar ZORA
! DKH2 DKH-def2-TZVP           # or ! X2C x2c-TZVPall
%rel
  FiniteNuc true               # finite nucleus model
  PictureChange true           # apply picture-change to properties
end`,'ORCA input')+
 '<p>SOC is handled in modules rather than a global SO-SCF, for example <code>%casscf ... DoSOC true</code>, <code>%tddft DoSOC true</code> (SOMF) and <code>%eprnmr</code> for g-tensors. For def2 sets, ECPs (<code>def2-ECP</code>) are applied automatically from Rb onward.</p>'+

 '<h3>4.7 Gaussian</h3>'+
 '<p>Gaussian offers a more limited, scalar-only relativistic route plus a broad ECP library.</p>'+
 CB(`#p B3LYP/Gen Integral=DKH      # second-order scalar Douglas–Kroll–Hess
#p B3LYP/GenECP                # mix all-electron and ECP atoms
#p B3LYP/LANL2DZ               # or SDD, CEP-31G; Pseudo=Read for custom ECPs`,'Gaussian input')+
 '<p>With <code>DKH</code> you must use relativistically contracted basis sets, otherwise errors cancel unpredictably. Gaussian has no routine two-component SO-SCF; SOC is usually handled through SO-ECPs or by other programs.</p>'+

 '<h2>5. Variational (during SCF) versus perturbative (post-SCF) treatment</h2>'+
 '<p>Relativistic effects may be introduced at two stages of the calculation:</p>'+
 '<p><b>(a) During the SCF (variational, “self-consistent”).</b> The scalar relativistic operators (ZORA, DKH, X2C, or the full Dirac operator) are in the one-electron Hamiltonian from the first iteration. Orbitals relax in the contracted/expanded form, so s- and p-shells shrink and d- and f-shells expand self-consistently. Spin–orbit can likewise be in the SCF, as in SO-ZORA, X2C-SO or 4c-DHF, giving spinors with j-dependent radial shapes (p½ versus p₃/₂).</p>'+
 '<p><b>(b) After the SCF (perturbative or state-interaction).</b> A non-relativistic (or scalar) wavefunction is computed first, and the relativistic operators are added afterwards:</p>'+
 '<ul>'+
 '<li>First-order perturbation theory with the mass–velocity and Darwin terms, or direct perturbation theory (DPT).</li>'+
 '<li>Spin–orbit state interaction (SO-SI): spin-free states from CASSCF/CASPT2/MRCI/TDDFT are used to build and diagonalise an SO matrix (RASSI-SO, SO-TDDFT, SO-MRCI).</li>'+
 '</ul>'+
 '<p>The practical difference is orbital relaxation. In the variational route the orbitals respond to relativity, so the treatment stays reliable across the periodic table; the cost is that of a non-relativistic calculation for scalar effects and roughly 2 to 8 times more for spin-orbit, because of complex arithmetic. Typical effects are bond shortening of about 0.05-0.2 Å in 5d-6p compounds and changes in bond energies of tens of kJ/mol. The post-SCF route is a cheap extra step on an existing wavefunction but leaves the orbitals unrelaxed. It is adequate for light atoms (Z below about 36) and for fine-structure splittings, intersystem-crossing rates and zero-field splittings when SOC is small compared with the energy gaps; for heavy atoms (5d, 6p, 4f, 5f) the perturbation series converges poorly and SOC errors can be large, because SOC reshapes the orbitals.</p>'+
 '<p>A rule of thumb: scalar relativity should be variational (it modifies the whole electronic structure, especially for Z &gt; 30), while SOC can often be post-SCF if it is a small perturbation (3d metals, light p-block, organic phosphorescence). For 5d/5f elements, strongly SO-split p-shells (Pb, Bi, At) or actinides, SOC must be included at the SCF level or at least in a multi-reference state-interaction scheme with enough states.</p>'+
 '<p>A related technical issue is <b>picture change</b>: after transforming the Hamiltonian from 4c to 2c, property operators must be transformed too. Ignoring this yields large errors for properties that sample the nucleus (hyperfine couplings, NMR shielding, Mössbauer isomer shifts, electric field gradients).</p>'+

 '<h2>6. ECPs versus other relativistic models</h2>'+
 '<p>An effective core potential (ECP), also called a pseudopotential, replaces the chemically inert core electrons with a one-electron operator, and treats only the valence electrons explicitly. Relativistic effects are folded into the potential by fitting it to all-electron relativistic reference calculations (usually Dirac-Fock or Wood-Boring).</p>'+
 '<p>The three approaches differ in which electrons are treated explicitly and in how relativity enters the calculation.</p>'+
 '<ul>'+
 '<li><b>ECPs</b> (for example LANL2DZ, SDD/Stuttgart, def2-ECP, CRENBL, SBKJC and AIMP model potentials) treat only the valence electrons, plus the semicore shells in small-core variants. Relativity is included implicitly through the fitted potential, which is scalar and may carry an optional SO-ECP term, so small valence-only basis sets suffice and the cost is lowest. The price is that core properties such as NMR parameters, electric field gradients, hyperfine couplings and Mössbauer shifts are not accessible, and that errors arise from the frozen core and the fitting procedure, with large-core ECPs less accurate and transferability not guaranteed.</li>'+
 '<li><b>ZORA, DKH and X2C</b> are all-electron methods in which relativity enters explicitly through an approximate or exact transformed Hamiltonian. They require larger basis sets with core functions and relativistic contractions, cost moderately more, and give access to core properties provided picture-change is handled, but they are sensitive to the basis set and, for DKH, to low-order truncation errors.</li>'+
 '<li><b>Four-component Dirac methods</b> (for example DIRAC, ReSpect and BERTHA) also treat all electrons and are exact within the Dirac–Coulomb(–Breit) model, but require very large kinetically balanced basis sets and are the most expensive, while likewise giving access to core properties.</li>'+
 '</ul>'+
 '<p>Two further considerations apply:</p>'+
 '<ul>'+
 '<li><b>Small-core versus large-core ECPs.</b> Small-core ECPs include the (n−1)s,p shells in the valence space and are far more reliable for transition metals and lanthanides; large-core ECPs (4f/5f-in-core, for Ln/An) are cheaper but notably less accurate.</li>'+
 '<li><b>ECPs do not replace the need to think about SOC.</b> An ECP gives scalar relativity; SO effects need a dedicated SO-ECP term or a separate SO treatment.</li>'+
 '</ul>'+

 '<h2>7. Recommendations</h2>'+
 '<ul>'+
 '<li><b>Z &lt; 18:</b> relativity is usually negligible for energies, but SOC still matters for spectroscopy and ISC.</li>'+
 '<li><b>3d metals and 4p/5p elements:</b> scalar DKH2 or ZORA (or X2C) with matching basis sets is essential for good thermochemistry. SOC is usually small and can be post-SCF.</li>'+
 '<li><b>4d/5d metals and heavy p-block:</b> use all-electron scalar relativity or a small-core ECP; add SOC variationally or via a good multi-reference state-interaction scheme.</li>'+
 '<li><b>Lanthanides and actinides:</b> multi-reference methods with scalar relativity and SO state interaction (OpenMolcas, ORCA) or SO-ZORA/4c (ADF, DIRAC).</li>'+
 '<li><b>Properties at the nucleus:</b> use all-electron X2C or 4c with proper picture-change; avoid ECPs.</li>'+
 '<li><b>Always match the basis set to the Hamiltonian:</b> do not combine a ZORA basis with DKH or the reverse, and never use a non-relativistic basis with a relativistic Hamiltonian without checking the effect.</li>'+
 '</ul>'+
 '<p>Relativistic methods are commonly available in almost all quantum chemistry packages, and these relativity-based keywords can convert a qualitatively incorrect description into a quantitatively useful one. It is always important to keep in mind the cost of such calculations based on the relativistic model used and the size of the system handled.</p>'},

{id:"actinide-l3-xanes",img:"images/blog/xanes.png",date:"2026-11-28",
 title:"Why Actinide L3-Edge XANES is Beyond Today’s Quantum Chemistry Codes?",
 sub:"What the uranium L3 edge measures, how its transitions split by symmetry, how far NWChem, ORCA and OpenMolcas get with uranyl",
 tags:["actinides","xas","l-edge","spectroscopy","multireference","computational-chemistry","orca","nwchem","openmolcas"],toc:true,
 body:
 '<p>For about a year I tried to reproduce the uranium L3-edge X-ray absorption near-edge structure (XANES) of uranyl(VI) complexes from first principles. I used three programs (NWChem, ORCA and OpenMolcas), used the D2h symmetry, included spin-orbit coupling (SOC) in every way the programs allow, and varied functionals, basis sets and active spaces. Some runs placed the edge in the right energy range. Only certain (also with restrictions) reproduced the shape of the spectrum: the white line, its shoulder peaks and the resonance above it.</p>'+
 '<p>This Open Notebook post is the write-up of that year. It explains what the L3 edge measures, what the experimental literature reports, how the transitions break up by symmetry, what each program did and did not do, and why I now think the problem is not a missing keyword. It is asking more of these programs than they were built to deliver. The last section lists the methods that are better suited to this edge.</p>'+
 '<h2>1. What the L3 edge measures</h2>'+
 '<p>At the L3 edge (about 17.17 keV for uranium) an X-ray photon removes an electron from the U 2p<sub>3/2</sub> core level. By the dipole selection rule (Δl = ±1), the electron excites mainly into empty U 6d (and 7s) levels, which gives the intense “white line”. A much weaker quadrupole transition (Δl = ±2) occupies the empty 5f levels, just below the white line. The L2 edge (2p<sub>1/2</sub>) lies about 3.8 keV higher, so the two edges are measured and discussed separately.</p>'+
 '<p>The near-edge region of a uranyl L3 spectrum contains features of quite different physical origin:</p>'+
 TB(['Feature','Origin','Energy range','Reference'],[
 ['Pre-edge shoulder','2p<sub>3/2</sub> → 5f (quadrupole)','≈ 6 eV below the white line; resolved only in high-resolution (HERFD) spectra','Vitova 2010 [1], 2015 [2]'],
 ['White line','2p<sub>3/2</sub> → 6d (dipole), 6dδ and 6dπ about 3.5 eV apart','17175.2 eV in Cs₂UO₂Cl₄ (HERFD)','Vitova 2015 [2]; Misael 2023 [3]'],
 ['Resonance ≈ 15 eV above the white line','Multiple scattering of the photoelectron along the O=U=O axis','Characteristic of all uranyl compounds','Hudson 1995 [4]'],
 ['Double-electron features','[2p4f] (and weaker [2p5d]) shake-up excitations','Above the edge, superimposed on the EXAFS','Hennig 2007 [5], 2008 [6]'],
 ['EXAFS oscillations','Single and multiple scattering from neighbouring atoms','From about 30–50 eV above the edge onwards','Allen 1997 [7]; Hudson 1996 [8]']],true)+
 '<p>Only the first two rows are transitions to bound or quasi-bound states. The third and fifth rows are photoelectron scattering in the continuum, and the fourth row is a two-electron process. This distinction is the core of the problem, and I return to it in Section 5.</p>'+
 '<h2>2. Experimental reports</h2>'+
 '<p>Most published uranyl L3 data are not interpreted as a list of electronic transitions:</p>'+
 '<ul><li><b>EXAFS, k³-weighted.</b> Much of the experimental L3 literature on uranyl is extended X-ray absorption fine structure. The oscillatory part χ(k) is multiplied by k³ to boost the weak signal at high photoelectron wavenumber k, Fourier-transformed, and fitted with scattering paths calculated by FEFF to obtain bond lengths and coordination numbers. Examples are the aquo and chloro complexes of the actinyl ions [7] and polarized measurements on oriented uranyl crystals [8].</li><li><b>Conventional XANES as a fingerprint.</b> The edge position and shape are compared with reference compounds to assign oxidation state and coordination. Den Auwer and co-workers point out that the actinide L3 edge carries structural information through its scattering features, but very little electronic information, because the short 2p core-hole lifetime broadens the edge [9].</li><li><b>High-energy-resolution fluorescence detection (HERFD).</b> Recording a narrow emission line instead of total fluorescence reduces the broadening below the core-hole width. This revealed the quadrupole 2p<sub>3/2</sub> → 5f pre-edge feature in U L3 spectra [1], and polarization-dependent HERFD on a single crystal of Cs₂UO₂Cl₄ separated 5f and 6d contributions along and perpendicular to the uranyl axis [2].</li></ul>'+
 '<p>So the experimental target that a calculation has to meet depends on which spectrum you compare with. A conventional spectrum has a single broad white line followed by the scattering resonance. A HERFD spectrum shows a pre-edge, a split white line and the same scattering resonance. In both cases, about half of what you see is not a bound-state transition.</p>'+
 '<h2>3. Symmetry break-up of the L3 transitions in D2h</h2>'+
 '<p>With the O=U=O axis along z (as in my symmetry post), the three U 2p orbitals fall into three different D2h irreps: 2p<sub>x</sub> = B3u, 2p<sub>y</sub> = B2u, 2p<sub>z</sub> = B1u. The acceptor orbitals are:</p>'+
 TB(['Acceptor','D2h irreps'],[
 ['U 7s','Ag'],
 ['U 6d','d<sub>z²</sub>, d<sub>x²−y²</sub> = Ag; d<sub>xy</sub> = B1g; d<sub>xz</sub> = B2g; d<sub>yz</sub> = B3g'],
 ['U 5f','f<sub>z³</sub>, f<sub>z(x²−y²)</sub> = B1u; f<sub>xz²</sub>, f<sub>x(x²−3y²)</sub> = B3u; f<sub>yz²</sub>, f<sub>y(3x²−y²)</sub> = B2u; f<sub>xyz</sub> = Au']],true)+
 '<p>The symmetry of each core-excited state is the product (core hole irrep) × (acceptor irrep). From the Ag ground state, a state is dipole allowed only if it is B1u (z-polarized, along the uranyl axis), B2u (y) or B3u (x, both perpendicular to the axis).</p>'+
 '<h3>2p → 6d and 7s (the white line)</h3>'+
 TB(['Acceptor','from 2p<sub>x</sub> (B3u)','from 2p<sub>y</sub> (B2u)','from 2p<sub>z</sub> (B1u)'],[
 ['7s, d<sub>z²</sub>, d<sub>x²−y²</sub> (Ag)','B3u (x)','B2u (y)','B1u (z)'],
 ['d<sub>xy</sub> (B1g)','B2u (y)','B3u (x)','Au (dark)'],
 ['d<sub>xz</sub> (B2g)','B1u (z)','Au (dark)','B3u (x)'],
 ['d<sub>yz</sub> (B3g)','Au (dark)','B1u (z)','B2u (y)']])+
 '<h3>2p → 5f (the quadrupole pre-edge)</h3>'+
 TB(['Acceptor','from 2p<sub>x</sub> (B3u)','from 2p<sub>y</sub> (B2u)','from 2p<sub>z</sub> (B1u)'],[
 ['f (B1u)','B2g','B3g','Ag'],
 ['f (B3u)','Ag','B1g','B2g'],
 ['f (B2u)','B1g','Ag','B3g'],
 ['f<sub>xyz</sub> (Au)','B3g','B2g','B1g']])+
 '<p>Three practical consequences:</p>'+
 '<ol><li><b>The two channels separate cleanly by parity.</b> All 2p → 6d/7s states are ungerade (B1u, B2u, B3u, Au); all 2p → 5f states are gerade (Ag, B1g, B2g, B3g). The white line lives in the u irreps and the pre-edge in the g irreps, so a dipole-only calculation of the u irreps will never show the 5f pre-edge.</li><li><b>The spin-orbit step needs every irrep.</b> Au states are dark on their own, but SOC mixes them (and the triplets) with the bright states. Dropping Au, or the triplets, removes components that the 2p<sub>3/2</sub>/2p<sub>1/2</sub> recoupling needs.</li><li><b>Polarization comes for free.</b> B1u carries the intensity parallel to the uranyl axis and B2u + B3u the perpendicular intensity, which is exactly what polarization-dependent HERFD measures [2].</li></ol>'+
 '<p>In OpenMolcas order (Ag, B3u, B2u, B1g, B1u, B2g, B3g, Au) the dipole irreps are Symmetry = 2, 3, 5, the dark ungerade irrep is 8, and the quadrupole (5f) irreps are 1, 4, 6, 7.</p>'+
 '<h2>4. What I tried, program by program</h2>'+
 '<p>The inputs below are templates of the set-ups I used for the bare uranyl dication, UO₂²⁺ (U=O 1.70 Å, approx.)</p>'+
 '<h3>4.1 NWChem: spin-orbit TDDFT only for closed-shell uranyl(VI)</h3>'+
 '<p>NWChem supports core-level TDDFT through a restricted excitation window: with ewin in the tddft block, only orbitals between the given energies (in hartree) donate electrons [10]. Relativity enters through ZORA/X2C/DKH in the relativistic block, and spin-orbit DFT runs through the sodft module.</p>'+
 CB(`start uo2
charge 2
geometry units angstrom
symmetry d2h
 U  0.000000  0.000000  0.000000
 O  0.000000  0.000000  1.700000
 O  0.000000  0.000000 -1.700000
end
basis "ao basis" spherical print
 # all-electron, relativistically contracted basis for U and O
 # (paste from the Basis Set Exchange) used dyall.ae3z (U);  cc-pVTZ (O)
end
relativistic
DOUGLAS-KROLL DKFULL
end
dft
 direct
 xc xcamb88 1.00 lyp 0.81 vwn_5 0.19 hfexch 1.00
 cam 0.33 cam_alpha 0.19 cam_beta 0.46
 grid xfine
 convergence energy 1d-8
end
tddft
 nroots 200
 ewin -710.0 -510.0   # the 2p orbitals lie within this range
end
task tddft energy`,'NWChem input (scalar ZORA, core TDDFT)')+
 '<p>Peaks were not obtained, and the empirical shifts required were between -820 and -960 eV. Although as high as 86.3 eV (in DIRAC) and 152.6 eV (in MOLPRO) in TDDFT method have been reported by Misael et al., Inorg.Chem.2023,62,11589−11601 and South et al, Phys. Chem. Chem. Phys., 2016, 18, 21010--21023, respectively, the range close to a 1000 eV shift was obviously pointing to a wrong peak.</p>'+
 '<img src="images/blog/actinide-l3-fig1.png" alt="Figure 1. The TDDFT 4-component DIRAC (from Inorg. Chem.2023,62,11589−11601) was taken as the reference, and the NWChem-calculated spectra are shown" style="display:block;max-width:100%;height:auto;margin:18px auto 6px">'+
 '<p class="cap">Figure 1. The TDDFT 4-component DIRAC (from Inorg. Chem.2023,62,11589−11601) was taken as the reference, and the NWChem-calculated spectra are shown</p>'+
 '<h3>4.2 ORCA: right energy range, right peaks for closed-shell</h3>'+
 '<p>ORCA computes XAS with TDDFT by restricting the core orbitals with OrbWin and spin-orbit coupling (SOMF, quasi-degenerate perturbation theory over the singlet and triplet roots) with DoSOC [11].</p>'+
 CB(`! CAM-B3LYP DKH2 SARC-DKH-TZVP SARC/J RIJCOSX TightSCF
%basis
  NewGTO O "cc-pVTZ-DK" end
end
%rel
  Method DKH
  PictureChange 2
end
%tddft
  nroots   150
  OrbWin[0] = 2,4,-1,-1   # donors: U 2p (0-based: U 1s = 0, U 2s = 1, U 2p = 2-4)
  XASLoc[0] = 2,4
  doquad true
  DecomposeFosc true
  DoSOC    true            # SOMF spin-orbit coupling over singlets and triplets
end
* xyz 2 1
U   0.000000   0.000000   0.000000
O   0.000000   0.000000   1.700000
O   0.000000   0.000000  -1.700000
*`,'ORCA input (core TDDFT with SOC)')+
 '<p>This was the most successful of the three. After the usual empirical shift, the 2p<sub>3/2</sub> excitations corresponded to the right energy window. Adding roots added more sticks at higher energy, whose positions moved when I changed the diffuse functions in the basis. The ORCA manual itself says that standard electronic structure methods do not describe the rising edge or the EXAFS region reasonably, and that the TDDFT approach targets the pre-edge [11].</p>'+
 '<img src="images/blog/actinide-l3-fig2.png" alt="Figure 2. All the three peaks were captured by ORCA&#x27;s restricted energy window (Y axis - osc strength a.u., X axis is Energy eV)" style="display:block;max-width:100%;height:auto;margin:18px auto 6px">'+
 '<p class="cap">Figure 2. All the three peaks were captured by ORCA\'s restricted energy window (Y axis - osc strength a.u., X axis is Energy eV)</p>'+
 '<p><b>The multiconfigurational route: core CASCI/NEVPT2.</b> I also tried ORCA’s multireference protocol for L-edges. It works in two steps: first, a state-averaged CASSCF optimizes the valence orbitals; second, the metal 2p orbitals are rotated into the active space and a CASCI (with NEVPT2 on top and spin-orbit coupling by QDPT) is solved over every singly core-excited configuration, without re-optimizing the orbitals.</p>'+
 '<p>The RAS restriction (at most one hole in RAS1) keeps double core holes out, which a full CAS(6,20) would include. For the orbital indices: uranyl(VI) has 106 electrons, so MOs 0–52 are occupied; with six active electrons, the 50 internal orbitals are MOs 0–49 and the active window is MOs 50–69. The three U 2p orbitals (MOs 2–4) are swapped with MOs 50–52 (RAS1), and MOs 53–69 form RAS2: the seven 5f and five 6d orbitals, plus the next five virtuals.</p>'+
 CB(`! DKH2 SARC-DKH-TZVP AutoAux RIJCOSX MORead NoIter
%moinp "uo2_step1.gbw"     # step 1 orbitals (see the note below)
%basis
  NewGTO O "cc-pVTZ" end
end
%method
  FrozenCore FC_None       # the U 2p must not be frozen
end
%scf
  rotate
    {2,50,90}              # U 2p -> just below the acceptor orbitals
    {3,51,90}
    {4,52,90}
  end
end
%rel
  PictureChange true
  FiniteNuc     true
end
%casscf
  nel  6
  norb 20
  mult 1,3
  nroots 52,100
  refs
    ras(6: 3 1/17/0 0)     # RAS1 = U 2p (max 1 hole) / RAS2 = 5f + 6d / no RAS3
  end
  maxiter 1                # CASCI on the step 1 orbitals
  rel
    DoSOC true             # SOC by QDPT over all singlets and triplets
  end
  PTMethod SC_NEVPT2       # dynamical correlation on top
end
* xyz 2 1
U   0.000000   0.000000   0.000000
O   0.000000   0.000000   1.700000
O   0.000000   0.000000  -1.700000
*`,'ORCA input (core RASCI/NEVPT2 with SOC)')+
 '<p>Step 1 is a RASSCF. The acceptors are valence bonding and virtual orbitals; the resultant orbitals were checked using LUSCUS (and with extra rotate pairs) to confirm that MOs 50-69 really were the valence bonding. Second, the core (2p) orbitals are rotated to the MOs right before 50-60, and the above calculation was carried out. This run did not reproduce the peaks.</p>'+
 '<h3>4.3 OpenMolcas: symmetry helped, post-SCF SOC did not</h3>'+
 '<p>OpenMolcas gave me the most control. The U 2p orbitals go into RAS1 with at most one hole, the valence 6 bonding orbitals of uranyl into RAS2, and the 5f/6d U valence acceptors into RAS3 with at most two electrons (check nactel = 18 1 2). The HEXS keyword removes all configurations in which RAS1 is fully occupied, so the CI targets core-excited states directly instead of hundreds of valence roots. Each irrep and spin is a separate RASSCF, and &amp;RASSI adds AMFI spin-orbit coupling afterwards.</p>'+
 '<p>Starting from the orbital counts of the symmetry post, the U 2p orbital is the first orbital of B3u, B2u and B1u. It is moved out of the inactive space into RAS1 (with Alter), so the inactive counts drop by one in those irreps:</p>'+
 TB(['Space (OpenMolcas order)','Ag','B3u','B2u','B1g','B1u','B2g','B3g','Au'],[
 ['Inactive','13','8','7','3','6','3','3','1'],
 ['RAS1 (U 2p)','0','1','1','0','1','0','0','0'],
 ['RAS2 (valence, bonding)','1','1','1','1','1','1','0','0'],
 ['RAS3 (U virtual)','2','1','2','0','3','0','1','1']])+
 CB(`&GATEWAY
  Title = uranyl
Coord
3
Angstrom
U       0.000000000      0.000000000      0.000000000
O      -1.740835000      0.000000000      0.000000000
O       1.740835000      0.000000000      0.000000000
Basis = ANO-RCC-VTZP
RICD

&SEWARD
 Relativistic = R02O

>>>  COPY $CurrDir/uranyl_ref.RasOrb INPORB

&RASSCF
lumorb
spin=1
Symmetry  =  1
nactel = 18 1 2
Inactive = 13 8 7 3 6 3 3 1
RAS1 = 0 1 1 0 1 0 0 0
RAS2 = 1 1 1 1 1 1 0 0
RAS3 = 2 1 2 0 3 0 1 1
Ciroot = 5 5 1
alter   # remove this for excited state runs and add CIOnly and HEXS 1 1
3
2 9 1
3 8 1
5 7 1
supsym  # for the exc. state run replace with RAS1 space orb, as already altered
0
1
1 1
1
1 1
0
1
1 1
0
0
0
Orblisting
all
Orbappear
compact

>>>  COPY $WorkDir/uranyl.RasOrb INPORB
&GRID_IT
all`,'OpenMolcas input (core-excited RASSCF with HEXS, then SO-RASSI)')+
 '<p>Repeat the &amp;RASSCF block for Symmetry = 5, 2, 3, 8 (Au) each at Spin = 1 and Spin = 3. Symmetry allowed the control of the type of orbitals added in the active space and the symmetry they belong to. But even with every irrep included, the energy range never came out right: the L3 manifold was too narrow of an energy range compared to that obtained from TDDFT and the experiment. The step that failed was the post-SCF spin-orbit treatment, for the reasons in point 2 below.</p>'+
 '<img src="images/blog/actinide-l3-fig3.png" alt="Figure 3. The symmetry did not capture the peak splittings and missed the third peak" style="display:block;max-width:100%;height:auto;margin:18px auto 6px">'+
 '<p class="cap">Figure 3. The symmetry did not capture the peak splittings and missed the third peak</p>'+
 '<h3>Summary of the three attempts</h3>'+
 TB(['Program','Method','Spin-orbit','Energy range','Peak shape','Main bottleneck'],[
 ['NWChem','ZORA/X2C/DKH core TDDFT (ewin)','Variational SO-DFT, closed shell only in my runs','Reasonable for U(VI)','Wrong peaks','No open-shell SO; bound states only'],
 ['ORCA','DKH2 core TDDFT (OrbWin)<br>RASCI/NEVPT2','SOMF, perturbative (QDPT)<br>SOMF, perturbative (QDPT)','Correct after shift<br>Correct energy range','Reproduced for closed shell<br>Not reproduced','No open-shell SO'],
 ['OpenMolcas','RASSCF/HEXS + RASSI','AMFI, state interaction','Not obtained','Not reproduced','Post-SCF SOC for a 2p hole']],true)+
 '<h2>5. Why this is asking too much</h2>'+
 '<p>Looking back, each program failed for a different reason, but all of the reasons come from the same place. A uranyl L3 spectrum needs six things at once, and each code provides only some of them.</p>'+
 '<ol><li><b>The spectrum is mostly not bound states.</b> The resonance about 15 eV above the white line is a multiple-scattering feature of the photoelectron travelling along the short O=U=O axis; it was first reproduced with real-space multiple-scattering theory (FEFF), not with molecular orbitals [4]. TDDFT and RASSCF in a Gaussian basis produce a finite set of discrete states. Above the ionization threshold these “states” are a discretized continuum whose positions and intensities follow the diffuse basis functions, not the physics. That is exactly what I saw in ORCA when I changed the basis. No number of roots turns a bound-state method into a scattering method.</li><li><b>The 2p<sub>3/2</sub> hole is far too relativistic for spin-orbit coupling added afterwards.</b> The U 2p spin-orbit splitting is about 3.8 keV. In a scalar (spin-free) calculation, 2p<sub>1/2</sub> and 2p<sub>3/2</sub> share one radial function, while the true 2p<sub>1/2</sub> spinor is noticeably more contracted. State interaction (RASSI) can recouple spins and orbitals, but it cannot reshape the radial core orbital. An error of only 1% in a 3.8 keV splitting is about 40 eV, wider than the entire near-edge window I was trying to reproduce. The state-interaction basis must also contain the 2p<sub>1/2</sub>-hole components of every irrep and both spins; any truncation shifts the L3 manifold. This is why OpenMolcas missed the energy range while ORCA, where the perturbative SOC acts over a complete set of single excitations from all three 2p orbitals, did not. Four-component and properly picture-change-corrected two-component calculations treat this splitting variationally and reproduce it well [12, 13].</li><li><b>Core-hole relaxation is huge and single excitations cannot capture all of it.</b> Even four-component damped-response TDDFT for Cs₂UO₂Cl₄ needed a shift of about 86–95 eV at the L3 edge, which the authors attribute to the missing orbital relaxation after the deep core hole is created [3]. A constant shift is harmless for one edge, but relaxation is not constant across states of different character, so relative peak positions also suffer.</li><li><b>Multi-electron excitations are outside linear-response TDDFT.</b> The [2p4f] double-electron features [5, 6] are shake-up processes. TDDFT in the adiabatic approximation and CIS-type methods contain only single excitations, so these features are absent by construction.</li><li><b>The lifetime broadening hides what the calculation resolves.</b> The U 2p<sub>3/2</sub> core-hole width is about 7.4-8.4 eV [3, 14], larger than the 3.5 eV separation of the 6dδ and 6dπ components of the white line [3]. A conventional spectrum therefore cannot confirm or reject a calculated splitting; only HERFD can, and HERFD is a two-photon process that is not identical to the absorption cross-section a TDDFT or RASSI calculation gives [15].</li><li><b>The environment shapes the edge.</b> For bare UO₂²⁺, the 6dπ component (T9) comes out so high in energy that the authors call it incompatible with any measured uranium L3 spectrum; adding the equatorial chlorides, explicitly or by embedding, brings it back [3]. A gas-phase uranyl model, which is what a symmetry-adapted calculation naturally uses, is the wrong model for the edge.</li></ol>'+
 '<p>So the request “give me the uranyl L3 XANES peaks” is really a request for: a variationally relativistic 2p<sub>3/2</sub> core hole, full orbital relaxation, open-shell capability, double excitations, a proper continuum with multiple scattering, and the condensed-phase environment, all in one calculation. NWChem, ORCA and OpenMolcas are each excellent at a subset of this list. None of them was designed to do all of it, and no tuning of symmetry, active space or SOC settings changes that.</p>'+
 '<h2>6. What to use instead</h2>'+
 '<ul><li><b>Real-space multiple scattering (FEFF).</b> FEFF solves for the photoelectron in a self-consistent cluster potential with a core hole [16] and is the method that first reproduced the uranyl resonance about 15 eV above the white line [4]. It is also what the k³-weighted EXAFS fits rely on. Its weakness is the muffin-tin potential, which is crude for the very short uranyl bonds (overlapping spheres were needed [4]).</li><li><b>Finite-difference XANES (FDMNES).</b> FDMNES solves the final-state problem on a real-space grid without the muffin-tin approximation [17]. It was used to explain the origin of the pre-edge in the first HERFD U L3 spectra [1].</li><li><b>Four- and two-component damped-response TDDFT (ReSpect, DIRAC).</b> These treat the 2p spin-orbit splitting variationally and give a continuous spectrum over a chosen frequency window [12, 13]. For the white line and pre-edge of uranyl in Cs₂UO₂Cl₄, including the equatorial ligands, this is the most rigorous molecular approach published so far [3]. It still lacks the scattering resonance. The main limitation is then that the codes discussed above restrict SOC to closed shell, except AMFI for RASSI in OpenMolcas.</li><li><b>Combine instead of forcing one method.</b> Use a molecular calculation (relativistic TDDFT, or RAS for open shells) to assign the pre-edge and the split white line against polarization-dependent HERFD, and FEFF or FDMNES for the resonance above the edge. Vitova and co-workers took exactly this route for Cs₂UO₂Cl₄, comparing ADF orbital energies and FEFF spectra with the experiment [2]. More recently, resonant inelastic X-ray scattering (RIXS) is a more common method to understand the excitation-emission spectra more completely. [18][20]</li><li><b>Move to an edge that wavefunction methods can handle.</b> At the U M4,5 edges (3d → 5f), the final states are bound, localized and multiconfigurational, and HERFD resolves them well. Relativistic RAS calculations reproduce these spectra and connect them to 5f covalency [18, 19, 20, 21]. For electronic-structure questions, the M4,5 and ligand K edges are the better experimental partners; the L3 edge is best used for structure (EXAFS).</li></ul>'+
 '<h2>7. In short</h2>'+
 '<ul><li>The uranyl L3 near-edge spectrum is a mix of bound-state transitions (2p → 5f, 2p → 6d), continuum scattering resonances and double-electron excitations, all under about 8 eV of lifetime broadening.</li><li>In D2h, the white line is within the ungerade irreps (B1u, B2u, B3u, with Au mixed in by SOC).</li><li>ORCA and NWChem’s spin-orbit TDDFT ran only for closed-shell U(VI); OpenMolcas missed the energy range because post-SCF SOC cannot fix a 2p<sub>3/2</sub> hole.</li><li>The missing pieces (continuum, variational 2p spin-orbit, relaxation, double excitations, environment) are beyond what bound-state molecular codes are built for. Use FEFF/FDMNES for the scattering part, relativistic damped-response TDDFT for the bound part, and the M4,5 edge for electronic structure.</li></ul>'+
 '<h2>References</h2>'+
 '<ol style="font-size:16px"><li>T. Vitova, K. O. Kvashnina, G. Nocton, G. Sukharina, M. A. Denecke, S. M. Butorin, M. Mazzanti, R. Caciuffo, A. Soldatov, T. Behrends, H. Geckeis, High energy resolution x-ray absorption spectroscopy study of uranium in varying valence states, Phys. Rev. B 82 (23) (2010). <a href="https://doi.org/10.1103/PhysRevB.82.235118">doi:10.1103/PhysRevB.82.235118</a></li><li>T. Vitova, J. C. Green, R. G. Denning, M. Löble, K. Kvashnina, J. J. Kas, K. Jorissen, J. J. Rehr, T. Malcherek, M. A. Denecke, Polarization dependent high energy resolution X-ray absorption study of dicesium uranyl tetrachloride, Inorg. Chem. 54, 174–182 (2015). <a href="https://doi.org/10.1021/ic5020016">doi:10.1021/ic5020016</a></li><li>W. A. Misael, A. S. P. Gomes, Core excitations of uranyl in Cs₂UO₂Cl₄ from relativistic embedded damped response time-dependent density functional theory calculations, Inorg. Chem. 62, 11589–11601 (2023). <a href="https://doi.org/10.1021/acs.inorgchem.3c01302">doi:10.1021/acs.inorgchem.3c01302</a></li><li>E. A. Hudson, J. J. Rehr, J. J. Bucher, Multiple-scattering calculations of the uranium L3-edge x-ray-absorption near-edge structure, Phys. Rev. B 52, 13815–13826 (1995). <a href="https://doi.org/10.1103/PhysRevB.52.13815">doi:10.1103/PhysRevB.52.13815</a></li><li>C. Hennig, Evidence for double-electron excitations in the L3-edge x-ray absorption spectra of actinides, Phys. Rev. B 75, 035120 (2007). <a href="https://doi.org/10.1103/PhysRevB.75.035120">doi:10.1103/PhysRevB.75.035120</a></li><li>C. Hennig, C. Le Naour, C. Den Auwer, Double photoexcitation involving 2p and 4f electrons in L3-edge x-ray absorption spectra of protactinium, Phys. Rev. B 77, 235102 (2008). <a href="https://doi.org/10.1103/PhysRevB.77.235102">doi:10.1103/PhysRevB.77.235102</a></li><li>P. G. Allen, J. J. Bucher, D. K. Shuh, N. M. Edelstein, T. Reich, Investigation of aquo and chloro complexes of UO₂²⁺, NpO₂⁺, Np⁴⁺, and Pu³⁺ by X-ray absorption fine structure spectroscopy, Inorg. Chem. 36, 4676–4683 (1997). <a href="https://escholarship.org/uc/item/1c66830h">eScholarship</a></li><li>E. A. Hudson, P. G. Allen, L. J. Terminello, M. A. Denecke, T. Reich, Polarized x-ray-absorption spectroscopy of the uranyl ion: comparison of experiment and theory, Phys. Rev. B 54, 156–165 (1996). <a href="https://doi.org/10.1103/PhysRevB.54.156">doi:10.1103/PhysRevB.54.156</a></li><li>C. Den Auwer et al., Combining theoretical chemistry and XANES multi-edge experiments to probe actinide valence states, C. R. Chim. 10, 859–871 (2007). <a href="https://doi.org/10.1016/j.crci.2006.12.012">doi:10.1016/j.crci.2006.12.012</a></li><li>NWChem documentation, CIS, TDHF, TDDFT (restricted excitation window via ecut). <a href="https://nwchemgit.github.io/Excited-State-Calculations.html">nwchemgit.github.io</a></li><li>ORCA 6 manual, Excited states via RPA, CIS, TD-DFT and SF-TDA, and Excited states calculations (X-ray absorption). <a href="https://www.faccts.de/docs/orca/6.1/manual/contents/spectroscopyproperties/tddft.html">faccts.de</a></li><li>L. Konecny, J. Vicha, S. Komorovsky, K. Ruud, M. Repisky, Accurate X-ray absorption spectra near L- and M-edges from relativistic four-component damped response time-dependent density functional theory, Inorg. Chem. 61, 830–846 (2022). <a href="https://doi.org/10.1021/acs.inorgchem.1c02412">doi:10.1021/acs.inorgchem.1c02412</a></li><li>L. Konecny, S. Komorovsky, J. Vicha, K. Ruud, M. Repisky, Exact two-component TDDFT with simple two-electron picture-change corrections: X-ray absorption spectra near L- and M-edges of four-component quality at two-component cost, J. Phys. Chem. A 127, 1360–1376 (2023). <a href="https://doi.org/10.1021/acs.jpca.2c08307">doi:10.1021/acs.jpca.2c08307</a></li><li>M. O. Krause, J. H. Oliver, Natural widths of atomic K and L levels, Kα X-ray lines and several KLL Auger lines, J. Phys. Chem. Ref. Data 8, 329 (1979). <a href="https://doi.org/10.1063/1.555595">doi:10.1063/1.555595</a></li><li>J. Kolorenč, K. O. Kvashnina, Theoretical modelling of high-resolution X-ray absorption spectra at uranium M4 edge, arXiv:2010.04410. <a href="https://arxiv.org/abs/2010.04410">arxiv.org/abs/2010.04410</a></li><li>A. L. Ankudinov, B. Ravel, J. J. Rehr, S. D. Conradson, Real-space multiple-scattering calculation and interpretation of x-ray-absorption near-edge structure, Phys. Rev. B 58, 7565–7576 (1998). <a href="https://doi.org/10.1103/PhysRevB.58.7565">doi:10.1103/PhysRevB.58.7565</a></li><li>Y. Joly, X-ray absorption near-edge structure calculations beyond the muffin-tin approximation, Phys. Rev. B 63, 125120 (2001). <a href="https://doi.org/10.1103/PhysRevB.63.125120">doi:10.1103/PhysRevB.63.125120</a></li><li>K. O. Kvashnina, S. M. Butorin, High-energy resolution X-ray spectroscopy at actinide M4,5 and ligand K edges: what we know, what we want to know, and what we can know, Chem. Commun. 58, 327–342 (2022). <a href="https://doi.org/10.1039/d1cc04851a">doi:10.1039/d1cc04851a</a></li><li>D.-C. Sergentu, J. Autschbach, X-ray absorption spectra of f-element complexes: insight from relativistic multiconfigurational wavefunction theory, Dalton Trans. 51, 1754–1764 (2022). <a href="https://doi.org/10.1039/D1DT04075H">doi:10.1039/D1DT04075H</a></li><li>R. Polly, B. Schacherl, J. Rothe, T. Vitova, Relativistic multiconfigurational ab initio calculation of uranyl 3d4f resonant inelastic X-ray scattering, Inorg. Chem. (2021). <a href="https://doi.org/10.1021/acs.inorgchem.1c02364">doi:10.1021/acs.inorgchem.1c02364</a></li><li>K. Stanistreet-Welsh, A. Kerridge, Bounding [AnO₂]²⁺ (An = U, Np) covalency by simulated O K-edge and An M-edge X-ray absorption near-edge spectroscopy, Phys. Chem. Chem. Phys. 25, 23753–23760 (2023). <a href="https://doi.org/10.1039/D3CP03149G">doi:10.1039/D3CP03149G</a></li></ol>'},
{id:"clock-transitions",img:"images/blog/qubit.png",date:"2026-12-05",
 title:"Clock Transitions: How Lanthanide Spin Qubits Learn to Ignore Magnetic Noise",
 sub:"Why some spin transitions barely notice a noisy magnetic environment, where that protection runs out, and why chemistry can tune it",
 tags:["spin-qubits","lanthanides","ligand-design","quantum-states"],toc:true,
 body:
 '<p>A spin qubit stores information in the phase of a superposition, and that phase is fragile. Every nuclear spin and every neighbouring electron spin in a crystal creates a small, fluctuating magnetic field. The qubit\'s transition frequency follows those fluctuations, the phase drifts, and the information is lost. This loss is called decoherence, and the time over which a spin keeps its phase is the coherence time, T<sub>2</sub> (or the phase memory time, T<sub>m</sub>).</p>'+
 '<p>The usual solution to decoherence is dilution: spread the magnetic molecules so thinly in a diamagnetic host that they barely feel each other. But qubits must interact to compute, so extreme dilution solves one problem while creating another (<a href="https://doi.org/10.1038/nature16984">Shiddiq et al., 2016</a>). Clock transitions take a different route. Instead of removing the noise, they make the qubit insensitive to it.</p>'+
 '<h2>1. What is a clock transition?</h2>'+
 '<p>Take two spin states whose energies move in opposite directions with the magnetic field. Without any coupling, they cross, and their energy difference changes linearly with the field. If something mixes the two states, a small gap Δ opens and the crossing becomes an avoided crossing. The transition frequency then follows f = √(Δ² + (γB)²), which has a minimum at the avoided crossing. At that minimum, the slope df/dB is zero: a small change in field does not change the frequency to first order. That point is the clock transition.</p>'+
 '<p>The name comes from atomic clocks and trapped-ion qubits, which use transitions of this kind between hyperfine states to stay stable against stray fields; Wolfowicz and co-workers showed that the same idea works for electron spins in a solid, using bismuth donors in silicon (<a href="https://doi.org/10.1038/nnano.2013.117">Wolfowicz et al., 2013</a>).</p>'+
 '<img src="images/blog/clock-transitions-fig1.png" alt="Energy levels with and without a gap, and the transition frequency with its minimum at the clock transition" style="display:block;max-width:100%;height:auto;margin:18px auto 6px">'+
 '<p class="cap">Figure 1. (a) Two spin levels cross when nothing mixes them (dashed) and avoid each other when a gap Δ opens (solid). (b) The transition frequency between them is then flat at the avoided crossing: this is the clock transition. Schematics of a simple two-level model.</p>'+
 '<p>The gap comes from two places. In a non-Kramers lanthanide ion such as Ho(III), a low-symmetry crystal field mixes the two components of the ground doublet, opening a tunnelling gap. In ions with a large nuclear spin, the hyperfine interaction between the electron and the nucleus can open the gap instead, as for Bi in silicon or Lu(II) molecules.</p>'+
 '<h2>2. How it reduces decoherence</h2>'+
 '<p>Because the slope is zero, magnetic noise reaches the qubit only through the curvature of f(B), which is a much weaker second-order effect. The same field fluctuation that reduces the frequency widely away from the clock transition barely moves it at the clock transition (Figure 2). The curvature scales roughly as γ²/Δ, so a larger gap gives a flatter minimum and better protection (<a href="https://doi.org/10.1039/d0sc01187h">Giménez-Santamarina et al., 2020</a>; <a href="https://doi.org/10.1021/jacs.3c09353">Stewart et al., 2024</a>).</p>'+
 '<img src="images/blog/clock-transitions-fig2.png" alt="The same field noise gives a small frequency spread at the clock transition and a large one away from it" style="display:block;max-width:100%;height:auto;margin:18px auto 6px">'+
 '<p class="cap">Figure 2. The same window of magnetic-field noise (vertical bands) produces a tiny frequency spread at the clock transition and a large one away from it (horizontal bands). Schematics drawn from the same two-level model.</p>'+
 '<p>The experiments show this clearly across very different systems:</p>'+
 '<ul><li><b>Bismuth donors in silicon.</b> In natural silicon, whose <sup>29</sup>Si nuclear spins are a strong source of magnetic noise, the electron spin coherence occurs at less than a millisecond from the clock transition to about 90 ms at it, roughly a hundredfold (<a href="https://doi.org/10.1038/nnano.2013.117">Wolfowicz et al., 2013</a>).</li><li><b>A holmium polyoxometalate, HoW<sub>10</sub>.</b> A small distortion from ideal symmetry opens a gap of about 9 GHz in the m<sub>J</sub> = ±4 ground doublet of Ho(III). At the clock transitions, T<sub>2</sub> reached up to 8.4 μs at 5 K, and stayed long even in crystals with 1% holmium, where ordinary transitions lose coherence within about 100 ns (<a href="https://doi.org/10.1038/nature16984">Shiddiq et al., 2016</a>).</li><li><b>A Lu(II) molecule.</b> Strong 6s character in the singly occupied orbital gives a very large hyperfine coupling (about 3.5 GHz) and a 9.2 GHz clock transition; the phase memory time rose from about 1 μs to as much as 12 μs at 5 K, in frozen solution (<a href="https://doi.org/10.1038/s41557-022-00894-4">Kundu et al., 2022</a>).</li></ul>'+
 '<p>Part of the protection is decoupling from nearby nuclei. Away from the clock transition in HoW<sub>10</sub>, the electron spin echo is modulated by neighbouring protons; at the clock transition that modulation vanishes, and the phase memory time is about eight times longer than far from it (<a href="https://doi.org/10.1038/s42005-023-01152-w">Kundu et al., 2023</a>).</p>'+
 '<h2>3. Chemistry sets the gap</h2>'+
 '<p>Because the gap comes from the crystal field or the hyperfine interaction, it can be designed. In a Ho(III) complex with a strong axial fluoride ligand, the crystal field opened a clock-transition gap of 116.4 GHz, and replacing the fluoride with neutral acetonitrile in a second complex raised it by a factor of about 2.2 (<a href="https://doi.org/10.1021/jacs.3c09353">Stewart et al., 2024</a>). Such large gaps could protect much better, but they also exist beyond the frequency of today\'s pulsed EPR spectrometers, so the coherence of these complexes has not yet been measured directly.</p>'+
 '<p>The source of the gap brings its own trade-off. Crystal-field clock transitions are easy to tune and reach convenient frequencies, but they are sensitive to small structural distortions and vibrations; hyperfine clock transitions are more robust to distortion but usually lie at lower frequencies (<a href="https://doi.org/10.1039/d0sc01187h">Giménez-Santamarina et al., 2020</a>).</p>'+
 '<h2>4. When clock transitions do not help, or make things worse</h2>'+
 '<p>A clock transition removes only the first-order sensitivity to magnetic noise. Everything else still reaches the qubit, and some of it reaches it more strongly:</p>'+
 '<ul><li><b>Distortions and electric fields.</b> If a structural distortion opens the gap, any fluctuation of that distortion shifts the clock frequency. In HoW<sub>10</sub>, the clock transition is strongly tuned by an applied electric field, so working at the clock transition increases the sensitivity to lattice distortions and electric-field noise (<a href="https://doi.org/10.1038/s41567-021-01355-4">Liu et al., 2021</a>).</li><li><b>Phonons and relaxation.</b> Spin-lattice relaxation is untouched. In HoW<sub>10</sub>, T<sub>2</sub> at the clock transition dropped by more than half on warming from 5 K to 7 K (<a href="https://doi.org/10.1038/nature16984">Shiddiq et al., 2016</a>).</li><li><b>Flip-flops between identical qubits.</b> Neighbouring spins with the same transition frequency can still exchange energy directly, which sets the remaining limit in concentrated samples (<a href="https://doi.org/10.1038/nnano.2013.117">Wolfowicz et al., 2013</a>; <a href="https://doi.org/10.1038/s42005-023-01152-w">Kundu et al., 2023</a>).</li><li><b>Qubits that cannot talk.</b> At the clock transition the qubit behaves almost as if it were non-magnetic, so the dipolar coupling it needs for two-qubit gates also vanishes (<a href="https://doi.org/10.1038/s41534-022-00647-8">Ullah et al., 2022</a>).</li></ul>'+
 '<img src="images/blog/clock-transitions-fig3.png" alt="Coherence peaks at the clock transition where the magnetic sensitivity drops to zero" style="display:block;max-width:100%;height:auto;margin:18px auto 6px">'+
 '<p class="cap">Figure 3. (a) Coherence time peaks where (b) the qubit\'s first-order magnetic sensitivity drops to zero. The same quantity sets how strongly the qubit couples to its neighbours, so the most protected point is also the most isolated one. Schematics drawn from the same two-level model; the shape, not the numbers, is the point.</p>'+
 '<p>The electric-field sensitivity of HoW<sub>10</sub> allowed coherent electrical control of the spin, and even independent control of the two inversion-related molecules in the unit cell (<a href="https://doi.org/10.1038/s41567-021-01355-4">Liu et al., 2021</a>). Building on that, a theoretical proposal couples two HoW<sub>10</sub> qubits by working slightly away from the clock transition and switching the interaction with electric-field pulses, trading a little protection for the ability to entangle them (<a href="https://doi.org/10.1038/s41534-022-00647-8">Ullah et al., 2022</a>).</p>'+
 '<h2>5. In short</h2>'+
 '<ul><li>A clock transition is an avoided crossing where the qubit frequency is flat against the magnetic field, so magnetic noise enters only at second order.</li><li>It has raised coherence times by up to two orders of magnitude in donors in silicon, in a holmium polyoxometalate and in a Lu(II) molecule.</li><li>The gap that creates it comes from the crystal field or the hyperfine interaction, so chemistry can tune it; a larger gap gives better protection.</li><li>The protection is magnetic and local: distortions, electric-field noise, phonons and flip-flops still decohere the qubit, and the protected point is also where qubits couple least.</li></ul>'+
 '<p>For lanthanide chemists, this makes the choice of ion as important as the choice of ligand. A crystal-field clock transition within the ground doublet needs a non-Kramers ion such as Ho(III), whose doublet the crystal field can split (<a href="https://doi.org/10.1021/jacs.3c09353">Stewart et al., 2024</a>). For a Kramers ion such as Dy(III), Kramers\' theorem keeps the ground doublet degenerate in zero field, so the gap has to come from somewhere else, such as the hyperfine interaction.</p>'+
 '<h2>References</h2>'+
 '<ol style="font-size:16px"><li>M. Shiddiq, D. Komijani, Y. Duan, A. Gaita-Ariño, E. Coronado, S. Hill, Enhancing coherence in molecular spin qubits via atomic clock transitions, Nature 531, 348–351 (2016). <a href="https://doi.org/10.1038/nature16984">doi:10.1038/nature16984</a></li><li>G. Wolfowicz, A. M. Tyryshkin, R. E. George, H. Riemann, N. V. Abrosimov, P. Becker, H.-J. Pohl, M. L. W. Thewalt, S. A. Lyon, J. J. L. Morton, Atomic clock transitions in silicon-based spin qubits, Nat. Nanotechnol. 8, 561–564 (2013). <a href="https://doi.org/10.1038/nnano.2013.117">doi:10.1038/nnano.2013.117</a></li><li>K. Kundu, J. R. K. White, S. A. Moehring, J. M. Yu, J. W. Ziller, F. Furche, W. J. Evans, S. Hill, A 9.2-GHz clock transition in a Lu(II) molecular spin qubit arising from a 3,467-MHz hyperfine interaction, Nat. Chem. 14, 392–397 (2022). <a href="https://doi.org/10.1038/s41557-022-00894-4">doi:10.1038/s41557-022-00894-4</a></li><li>K. Kundu, J. Chen, S. Hoffman, J. Marbey, D. Komijani, Y. Duan, A. Gaita-Ariño, J. Stanton, X. Zhang, H.-P. Cheng, S. Hill, Electron-nuclear decoupling at a spin clock transition, Commun. Phys. 6, 38 (2023). <a href="https://doi.org/10.1038/s42005-023-01152-w">doi:10.1038/s42005-023-01152-w</a></li><li>R. Stewart, A. B. Canaj, S. Liu, E. Regincós Martí, A. Celmina, G. Nichol, H.-P. Cheng, M. Murrie, S. Hill, Engineering clock transitions in molecular lanthanide complexes, J. Am. Chem. Soc. 146, 11083–11094 (2024). <a href="https://doi.org/10.1021/jacs.3c09353">doi:10.1021/jacs.3c09353</a></li><li>S. Giménez-Santamarina, S. Cardona-Serra, J. M. Clemente-Juan, A. Gaita-Ariño, E. Coronado, Exploiting clock transitions for the chemical design of resilient molecular spin qubits, Chem. Sci. 11, 10718–10728 (2020). <a href="https://doi.org/10.1039/d0sc01187h">doi:10.1039/d0sc01187h</a></li><li>J. Liu, J. Mrozek, A. Ullah, Y. Duan, J. J. Baldoví, E. Coronado, A. Gaita-Ariño, A. Ardavan, Quantum coherent spin–electric control in a molecular nanomagnet at clock transitions, Nat. Phys. 17, 1205–1209 (2021). <a href="https://doi.org/10.1038/s41567-021-01355-4">doi:10.1038/s41567-021-01355-4</a></li><li>A. Ullah, Z. Hu, J. Cerdá, J. Aragó, A. Gaita-Ariño, Electrical two-qubit gates within a pair of clock-qubit magnetic molecules, npj Quantum Inf. 8, 133 (2022). <a href="https://doi.org/10.1038/s41534-022-00647-8">doi:10.1038/s41534-022-00647-8</a></li></ol>'},
{id:"active-space",img:"images/blog/activespace.png",date:"2026-12-12",
 title:"Choosing an Active Space: CAS and RAS for d- and f-Block Complexes",
 sub:"What an active space is, how to pick one, and why restricted spaces are the practical route to accurate and efficient spectral computations",
 tags:["multireference","computational-chemistry","openmolcas","xas","spectroscopy","lanthanides","actinides"],toc:true,
 body:
 '<p>Hartree-Fock and Kohn-Sham DFT describe a molecule with a single electronic configuration. That is not enough for open-shell transition-metal, lanthanide and actinide ions, near-degenerate excited states or a core hole, where several configurations matter at once. Multiconfigurational methods handle these cases. However, including every possible configuration of all electrons in all orbitals (a full configuration interaction) is practically impossible for anything but the smallest molecules. Instead, we choose a small set of orbitals where the electronic structure is most likely to need more than one configuration, typically the partly filled d or f shell, the bonding and antibonding orbitals involved, or the core orbital being excited. Every configuration is then allowed only inside this set. So you have to tell the program which orbitals and electrons need that extra freedom. That choice is the active space. It is the most important decision in a CASSCF, RASSCF or CASPT2/NEVPT2 calculation, and it is made by the user, not the code.</p>'+
 '<h2>1. What is an active space?</h2>'+
 '<p>In the complete active space SCF (CASSCF) method, the orbitals are split into three groups (<a href="https://doi.org/10.1016/0301-0104(80)80045-0">Roos et al., 1980</a>)</p>'+
 '<ul><li><b>Inactive</b> orbitals are always doubly occupied (core and chemically quiet valence orbitals).</li><li><b>Active</b> orbitals can hold 0, 1 or 2 electrons in every possible arrangement. The wavefunction contains all of these configurations (a full CI within the active space).</li><li><b>Virtual</b> orbitals stay empty.</li></ul>'+
 '<p>Both the CI coefficients and the orbitals are optimised. The notation CAS(n,m) means n electrons in m active orbitals. The catch is cost: the number of configurations grows factorially with m, so a conventional CASSCF is limited to a space of only a few tens of orbitals at most, and usually far fewer.</p>'+
 '<h2>2. How is it chosen?</h2>'+
 '<p>There is no single set of numbers to memorize, but a few rules cover most inorganic cases (<a href="https://doi.org/10.1002/qua.23068">Veryazov et al., 2011</a>):</p>'+
 '<ul><li><b>Start from the chemistry.</b> Put in the orbitals whose occupation changes in the process you study: the partly filled d or f shell, the bonding/antibonding pair of a bond that breaks, the donor and acceptor orbitals of a charge-transfer state.</li><li><b>Look at natural occupation numbers.</b> After a trial calculation, orbitals with occupations close to 2 or 0 can usually move out of the active space. Those clearly in between should stay in.</li><li><b>Know your shell.</b> For 3d metals, the 3d shell is the minimum. Late 3d metals often also need a second, more diffuse d shell (3d′), the “double-shell effect”. For lanthanides, the 4f orbitals are core-like, so the 4f shell alone is often enough. For actinides, the 5f and 6d orbitals mix with ligand orbitals, so you need to include the bonding partners too.</li><li><b>Keep it balanced.</b> Every state you compare (ground and excited, or two geometries) needs the same active space, usually with state-averaged orbitals.</li></ul>'+
 '<p>Automated schemes now help with this choice, for example, selecting orbitals from their entanglement in a cheap DMRG calculation (<a href="https://doi.org/10.1021/acs.jctc.6b00156">Stein &amp; Reiher, 2016</a>). They are worth trying, but the result should still make chemical sense.</p>'+
 '<h2>3. CAS or RAS: why restrict the space?</h2>'+
 '<p>In the restricted active space (RAS) approach, the active orbitals are split again into three subspaces (<a href="https://doi.org/10.1063/1.455063">Olsen et al., 1988</a>; <a href="https://doi.org/10.1021/j100377a011">Malmqvist et al., 1990</a>):</p>'+
 '<ul><li><b>RAS1</b>: doubly occupied in the reference, with a maximum number of <b>holes</b> allowed.</li><li><b>RAS2</b>: treated exactly as a CAS, with every configuration.</li><li><b>RAS3</b>: empty in the reference, with a maximum number of <b>electrons</b> allowed.</li></ul>'+
 '<p>So RAS keeps the full freedom only where it is needed (RAS2) and allows just single or double excitations into and out of the other two subspaces (Figure 1). This is useful in three situations:</p>'+
 '<ol><li><b>Bigger spaces at lower cost.</b> Correlated orbitals such as a 3d′ shell or ligand orbitals can be added without a full CI over all of them. Dynamic correlation can then be added with RASPT2 (<a href="https://doi.org/10.1063/1.2920188">Malmqvist et al., 2008</a>).</li><li><b>Core-level spectroscopy.</b> Putting the core orbitals (Fe 2p, Ln/An 3d) in RAS1 with at most one hole gives exactly the core-excited configurations you need, while the valence shell in RAS2 keeps its full multiplet structure. This is the core RAS approach for metal L-edge (<a href="https://doi.org/10.1063/1.4896373">Pinjari et al., 2014</a>) and K pre-edge spectra (<a href="https://doi.org/10.1039/C5CP07487H">Guo et al., 2016</a>).</li><li><b>Targeting specific excitations</b>, for example only charge transfer from a ligand set, without paying for every configuration of a large CAS.</li></ol>'+
 '<p>The price is that a RAS wavefunction is no longer complete in its active space, so results depend on where you set the RAS1/RAS3 boundaries and limits. That should be tested, not assumed.</p>'+
 '<img src="images/blog/active-space-fig1-cas-ras-gas.png" alt="Orbital-space partitions for CAS, RAS and GAS wavefunctions" style="display:block;max-width:100%;height:auto;margin:18px auto 6px">'+
 '<p class="cap">Figure 1. How CAS, RAS and GAS divide the orbitals. CAS has one active space with every configuration. RAS splits it into RAS1 (limited holes), RAS2 (every configuration) and RAS3 (limited electrons). GAS allows any number of subspaces, each with its own electron limits.</p>'+
 '<h2>4. Four examples: d and f block, open and closed shell</h2>'+
 '<p>Figure 2 shows one valence active space and one core active space for each of four systems.</p>'+
 '<ul><li><b>(a) [FeCl<sub>4</sub>]<sup>−</sup>, Fe(III) d<sup>5</sup>, open shell.</b> The five 3d orbitals with five electrons, CAS(5,5), give the ligand-field states. For the Fe L<sub>2,3</sub>-edge (2p→3d), add the three Fe 2p orbitals in RAS1 with at most one hole: RAS(11,8) i.e., RAS1 (6 e- in 3 orbitals; 1 hole) corresponding to Fe 2p; RAS2 (5, 5) Fe 3d; RAS3 (0, 0), giving RAS(11,8). Chloride 3p orbitals can be added when ligand-to-metal charge transfer matters.</li><li><b>(b) [Fe(CN)<sub>6</sub>]<sup>4−</sup>, low-spin Fe(II) d<sup>6</sup>, closed shell.</b> The ground state is well described by one configuration, but the excited states are not, so CAS(6,5) over 3d is still the minimum. Cyanide is a π acceptor, and its π* orbitals belong in the space (for example, in RAS3) when back-bonding shapes the spectrum. For example,  RAS1 (6, 3; 1 hole) Fe 2p; RAS2 (6, 5) Fe 3d; RAS3 (0, 3; 1 electron) CN π*. As of the start of the calculation, there are no electrons in the 3 RAS3 orbitals, which would allow a maximum of one electron on excitation. For accounting for double excitations, this number can be increased to 2. [NOTE: the number of electron hole (in RAS1) and the number of electrons excited into RAS3 are mentioned separately in different formats in different software - see the <code>Nactel</code> keyword below for OpenMolcas). Further, in the core RAS study of Pinjari et al., which included the back-bonding ferricyanide ion [Fe(CN)<sub>6</sub>]<sup>3−</sup>, the spectra depended on which orbitals were active, and this sensitivity was used to assign spectral features.</li><li><b>(c) Ho(III) complex, 4f<sup>10</sup>, open shell.</b> The seven 4f orbitals with ten electrons, CAS(10,7), followed by spin-orbit coupling, give the crystal-field states, g-tensors and tunnelling gaps behind lanthanide single-molecule magnets and clock transitions (see my <a href="https://abigailjennifer.github.io/post.html?p=clock-transitions">clock-transitions post</a>). For the M<sub>5</sub> edge (3d→4f), the Ho 3d orbitals go in RAS1 with at most one hole: RAS(20,12), i.e., RAS1 (10, 5; 1 hole) Ho 3d; RAS2 (10, 7) Ho 4f; RAS3 (0, 0), giving RAS(20,12)</li><li><b>(d) Uranyl, UO<sub>2</sub><sup>2+</sup>, U(VI) 5f<sup>0</sup>, closed shell.</b> Here the 5f shell is empty, but the U–O bonds are strongly covalent. A valence space therefore holds the σ and π bonding orbitals and their antibonding partners, CAS(12,12). For f–f and charge-transfer spectra the non-bonding 5fδ<sub>u</sub> and 5fφ<sub>u</sub> orbitals are added too. For the M<sub>4,5</sub> edges (3d→5f), the U 3d orbitals go in RAS1 with at most one hole, i.e., RAS1 (10, 5; 1 hole) U 3d; RAS2 (12, 12) σ, π, σ*, π*; RAS3 (0, 4; 1 electron) 5fδᵤ, 5fφᵤ, giving RAS(22,21). The L<sub>3</sub> edge (2p→6d) is a much harder case (see my <a href="https://abigailjennifer.github.io/post.html?p=actinide-l3-xanes">L-edge XANES post</a>).</li></ul>'+
 '<img src="images/blog/active-space-fig2-examples.png" alt="Level diagrams of valence and core active spaces for FeCl4-, Fe(CN)6 4-, a Ho(III) complex and uranyl" style="display:block;max-width:100%;height:auto;margin:18px auto 6px">'+
 '<p class="cap">Figure 2. Valence (teal) and core (purple) active spaces for (a) [FeCl<sub>4</sub>]<sup>−</sup>, (b) [Fe(CN)<sub>6</sub>]<sup>4−</sup>, note: (12,8) is before adding the 3 π* i.e., six CN⁻ ligands have 12 π* orbitals but only three with t₂g symmetry overlap with the Fe t₂g (3d) (c) a Ho(III) complex and (d) uranyl. Orange marks orbitals added for specific effects (back-bonding in b, f–f and charge-transfer spectra in d). Orbital sketches show the type of orbital only. Schematic, not drawn to energy scale.</p>'+
 '<p>In OpenMolcas, a core RAS input for example (a) needs only a few lines. <code>Nactel</code> gives the number of active electrons, the maximum number of holes in RAS1 and the maximum number of electrons in RAS3:</p>'+
 CB(`&RASSCF
 Spin   = 6          * high-spin Fe(III) ground state
 Nactel = 11 1 0     * 11 electrons, max 1 hole in RAS1, max 0 electrons in RAS3 (typically max 2 electrons are allowed in RAS3)
 Ras1   = 3          * Fe 2p
 Ras2   = 5          * Fe 3d
 * Inactive = ...    (set for your system)`,'OpenMolcas input')+
 '<p>One practical problem with core holes is that the orbital optimisation tends to let the hole “fall” back into the valence shell. Keeping the core orbitals in RAS1 with a hole limit, and using options that remove states without a core hole (such as <code>HEXS</code> in OpenMolcas), keeps the calculation on the core-excited states you want. Also <code>SUPSym</code> keyword is used to hold the core orbitals in the RAS1 space.</p>'+
 '<h2>5. Beyond RAS: GAS and related spaces</h2>'+
 '<p>The <b>generalized active space</b> (GAS) method takes the RAS idea further: any number of subspaces, each with its own minimum and maximum number of electrons (<a href="https://doi.org/10.1063/1.3611401">Ma et al., 2011</a>). The occupation-restricted multiple active space (ORMAS) method is built on the same idea (<a href="https://doi.org/10.1063/1.1615954">Ivanic, 2003</a>). This is useful for multi-metal systems, where each metal centre can be its own subspace. For very large spaces, DMRG- and quantum Monte Carlo-based CASSCF replace the full CI altogether, but choosing the orbitals is still the user\'s job.</p>'+
 '<h2>6. In short</h2>'+
 '<ul><li>The active space should contain the orbitals whose occupation actually changes; natural occupations help you pick the right orbitals - but with practice a chemical intuition should just be fine.</li><li>d-block: 3d (plus 3d′ for late metals). Lanthanides: usually just 4f. Actinides: 5f/6d plus their ligand bonding partners.</li><li>CAS when the space is small; RAS when you need more orbitals, or a core hole; GAS when the problem has several separate pieces.</li><li>Active space benchmark is oftentimes a study by itself - but an enlarged active space merely with secondary and higher contributions to the chemistry would heavily increase the cost with little to negiligible increase in accuracy.</li></ul>'+
 '<h2>References</h2>'+
 '<ol style="font-size:16px"><li>B. O. Roos, P. R. Taylor, P. E. M. Siegbahn, A complete active space SCF method (CASSCF) using a density matrix formulated super-CI approach, <i>Chem. Phys.</i> <b>48</b>, 157–173 (1980). <a href="https://doi.org/10.1016/0301-0104(80)80045-0">doi:10.1016/0301-0104(80)80045-0</a></li><li>J. Olsen, B. O. Roos, P. Jørgensen, H. J. Aa. Jensen, Determinant based configuration interaction algorithms for complete and restricted configuration interaction spaces, <i>J. Chem. Phys.</i> <b>89</b>, 2185–2192 (1988). <a href="https://doi.org/10.1063/1.455063">doi:10.1063/1.455063</a></li><li>P.-Å. Malmqvist, A. Rendell, B. O. Roos, The restricted active space self-consistent-field method, implemented with a split graph unitary group approach, <i>J. Phys. Chem.</i> <b>94</b>, 5477–5482 (1990). <a href="https://doi.org/10.1021/j100377a011">doi:10.1021/j100377a011</a></li><li>J. Ivanic, Direct configuration interaction and multiconfigurational self-consistent-field method for multiple active spaces with variable occupations. I. Method, <i>J. Chem. Phys.</i> <b>119</b>, 9364–9376 (2003). <a href="https://doi.org/10.1063/1.1615954">doi:10.1063/1.1615954</a></li><li>P.-Å. Malmqvist, K. Pierloot, A. R. M. Shahi, C. J. Cramer, L. Gagliardi, The restricted active space followed by second-order perturbation theory method: Theory and application to the study of CuO<sub>2</sub> and Cu<sub>2</sub>O<sub>2</sub> systems, <i>J. Chem. Phys.</i> <b>128</b>, 204109 (2008). <a href="https://doi.org/10.1063/1.2920188">doi:10.1063/1.2920188</a></li><li>V. Veryazov, P.-Å. Malmqvist, B. O. Roos, How to select active space for multiconfigurational quantum chemistry?, <i>Int. J. Quantum Chem.</i> <b>111</b>, 3329–3338 (2011). <a href="https://doi.org/10.1002/qua.23068">doi:10.1002/qua.23068</a></li><li>D. Ma, G. Li Manni, L. Gagliardi, The generalized active space concept in multiconfigurational self-consistent field methods, <i>J. Chem. Phys.</i> <b>135</b>, 044128 (2011). <a href="https://doi.org/10.1063/1.3611401">doi:10.1063/1.3611401</a></li><li>R. V. Pinjari, M. G. Delcey, M. Guo, M. Odelius, M. Lundberg, Restricted active space calculations of L-edge X-ray absorption spectra: From molecular orbitals to multiplet states, <i>J. Chem. Phys.</i> <b>141</b>, 124116 (2014). <a href="https://doi.org/10.1063/1.4896373">doi:10.1063/1.4896373</a></li><li>M. Guo, L. K. Sørensen, M. G. Delcey, R. V. Pinjari, M. Lundberg, Simulations of iron K pre-edge X-ray absorption spectra using the restricted active space method, <i>Phys. Chem. Chem. Phys.</i> <b>18</b>, 3250–3259 (2016). <a href="https://doi.org/10.1039/C5CP07487H">doi:10.1039/C5CP07487H</a></li><li>C. J. Stein, M. Reiher, Automated selection of active orbital spaces, <i>J. Chem. Theory Comput.</i> <b>12</b>, 1760–1771 (2016). <a href="https://doi.org/10.1021/acs.jctc.6b00156">doi:10.1021/acs.jctc.6b00156</a></li></ol>'},
{id:"single-aniso-clock-transitions",img:"images/blog/single_aniso.png",date:"2026-12-19",
 title:"From SINGLE_ANISO: Reading the Crystal-Field Parameters of a Ho(III) Spin Qubit",
 sub:"Which crystal-field terms set the ground doublet, which ones open the tunnelling gap, and other details in a Single_Aniso output",
 tags:["lanthanides","spin-qubits","quantum-states","multireference","openmolcas"],toc:true,
 body:
 '<p>In my <a href="https://abigailjennifer.github.io/post.html?p=clock-transitions">clock-transitions post</a>, the gap Δ that protects a spin qubit appeared as a calculated number. For a lanthanide complex, that number is obtained in the crystal field, and a CASSCF/NEVPT2 calculation followed by SINGLE_ANISO is the usual way to get at it. SINGLE_ANISO computes the spin-orbit states and matches them onto a pseudospin and a crystal-field Hamiltonian (<a href="https://doi.org/10.1063/1.4739763">Chibotaru &amp; Ungur, 2012</a>). This post shows how to read that crystal field with a clock transition in mind, using the holmium polyoxometalate HoW<sub>10</sub> as the worked example.</p>'+
 '<h2>1. The crystal-field Hamiltonian in the output</h2>'+
 '<p>With the <code>CRYS</code> keyword (for example <code>CRYS</code> followed by <code>Ho</code>), SINGLE_ANISO projects the states of the ground J multiplet onto a crystal-field Hamiltonian (<a href="https://doi.org/10.1002/chem.201605102">Ungur &amp; Chibotaru, 2017</a>):</p>'+
 CB(`H_CF = Σ(k = 2, 4, 6) Σ(q = −k … k)  B(k,q) · O(k,q)`,'Equation: crystal-field Hamiltonian')+
 '<p>The O(k,q) are extended Stevens operators of J (<a href="https://doi.org/10.1088/0953-8984/16/32/018">Rudowicz &amp; Chung, 2004</a>), and the B(k,q) are the parameters, in cm<sup>−1</sup>. For an f-electron multiplet only even ranks up to k = 6 occur, so a complex with no symmetry has 5 + 9 + 13 = 27 parameters. Terms with negative q are the sine-type counterparts of those with positive q. The parameters refer to a chosen axis frame, by default the main magnetic axes of the ground doublet, which can be changed with <code>QUAX</code>. Before comparing with published values, check that both use the same operator normalisation (Stevens or Wybourne) and the same frame.</p>'+
 CB(`&SINGLE_ANISO
 CRYS
 Ho          * CF parameters of the Ho(III) 5I8 multiplet
 * MLTP ...  (group the low-lying states, as in my SINGLE_ANISO post)`,'OpenMolcas input')+
 '<h2>2. Diagonal and off-diagonal terms</h2>'+
 '<p>The key to reading the parameters is what each one does to the |J, m<sub>J</sub>⟩ states:</p>'+
 '<ul><li><b>q = 0 terms (B(2,0), B(4,0), B(6,0)) are diagonal.</b> They do not mix m<sub>J</sub> states. They set the energy ladder, decide which |m<sub>J</sub>| doublet is the ground state, and define the easy (Ising) axis.</li><li><b>q ≠ 0 terms are off-diagonal.</b> A term with index q connects m<sub>J</sub> with m<sub>J</sub> ± q. These terms come from lowering of symmetry, and they are what can open a gap between +m<sub>J</sub> and −m<sub>J</sub>.</li><li><b>Non-Kramers ions (Ho(III), Tb(III)).</b> The ±m<sub>J</sub> doublet splits if a chain of off-diagonal steps leads from +m<sub>J</sub> to −m<sub>J</sub>. If it takes n steps, the gap grows roughly as the n-th power of the off-diagonal parameter, so the lower the order, the larger the gap.</li><li><b>Kramers ions (Dy(III), Er(III), Yb(III)).</b> No crystal-field term can split the ground doublet: Kramers\' theorem keeps it degenerate in zero field. A clock transition then needs another source of gap, such as the hyperfine interaction.</li></ul>'+
 '<p>HoW<sub>10</sub> shows this neatly. The Ho(III) ion is in a nearly D<sub>4d</sub> environment, for which only the axial terms B(2,0), B(4,0) and B(6,0) are allowed. Small deviations from D<sub>4d</sub> in the crystal make the tetragonal term B(4,4) operative, which connects m<sub>J</sub> = +4 and −4 in second order (via m<sub>J</sub> = 0) and opens a gap of about 9.18 GHz (<a href="https://doi.org/10.1038/nature16984">Shiddiq et al., 2016</a>).</p>'+
 '<p>To see this in numbers, the crystal field from the published parameters (B(2,0) = 0.601, B(4,0) = 6.96 × 10<sup>−3</sup>, B(6,0) = −5.10 × 10<sup>−5</sup> and B(4,4) = 3.14 × 10<sup>−3</sup> cm<sup>−1</sup>) along with its diagonalization for J = 8 are shown in Figure 1. The ground doublet is |m<sub>J</sub>| = 4, the next doublet (|m<sub>J</sub>| = 5) lies 17 cm<sup>−1</sup> higher, and the whole multiplet spans 326 cm<sup>−1</sup>. The ground doublet splits by 9.16 GHz, against 9.18 GHz reported. Doubling B(4,4) multiplies the gap by 3.99, as expected for a second-order effect (Figure 1). The |m<sub>J</sub>| = 2 pair, which B(4,4) connects directly (+2 → −2), is split at first order into two levels about 16 cm<sup>−1</sup> apart.</p>'+
 '<img src="images/blog/aniso-ct-fig1-crystal-field.png" alt="Crystal-field levels of the Ho(III) 5I8 multiplet in HoW10 and the ground-doublet gap as a function of B44" style="display:block;max-width:100%;height:auto;margin:18px auto 6px">'+
 '<p class="cap">Figure 1. (a) Crystal-field levels of the Ho(III) <sup>5</sup>I<sub>8</sub> multiplet in HoW<sub>10</sub>, labelled by their main |m<sub>J</sub>| component. (b) The ground-doublet gap Δ as the off-diagonal parameter B(4,4) is varied, with all other parameters fixed; the dot marks the published value. Calculated here from the crystal-field parameters of Shiddiq et al. (2016).</p>'+
 '<h2>3. From the output to the clock transition</h2>'+
 '<p>Four numbers from a SINGLE_ANISO run are enough to predict where the clock transitions are:</p>'+
 '<ol><li><b>The gap Δ</b> is the energy difference between the first two spin-orbit states (1 cm<sup>−1</sup> = 29.979 GHz).</li><li><b>The g-tensor of the ground quasi-doublet.</b> For a non-Kramers doublet g<sub>X</sub> = g<sub>Y</sub> = 0, and g<sub>Z</sub> ≈ 2g<sub>J</sub>|m<sub>J</sub>|. For |m<sub>J</sub>| = 4 of Ho(III) (g<sub>J</sub> = 5/4), g<sub>Z</sub> ≈ 10, so the qubit frequency changes by about 140 GHz per tesla away from the clock transition.</li><li><b>The composition of the ground doublet</b> (how pure |±4⟩ it is), which tells you whether the simple two-level picture holds.</li><li><b>The hyperfine coupling</b>, which is not part of the crystal-field output. <sup>165</sup>Ho (I = 7/2, the only stable isotope) has A ≈ 830 MHz in HoW<sub>10</sub> (<a href="https://doi.org/10.1038/nature16984">Shiddiq et al., 2016</a>); gets it from experiment or a separate calculation.</li></ol>'+
 '<p>Without hyperfine coupling, the qubit frequency is f = √(Δ² + (g<sub>Z</sub>μ<sub>B</sub>B/h)²), with its clock transition at zero field. The hyperfine term splits the ground doublet into eight pairs, one for each nuclear state m<sub>I</sub>, and shifts each avoided crossing to a field B = −A·m<sub>I</sub>/(g<sub>J</sub>μ<sub>B</sub>). Adding Zeeman and hyperfine terms to the same crystal field and diagonalising all 136 electronuclear states, I get four clock transitions at 9.15 GHz, at 23.6, 70.9, 118.1 and 165.4 mT (Figure 2). These are the four fields reported for HoW<sub>10</sub> (<a href="https://doi.org/10.1038/nature16984">Shiddiq et al., 2016</a>). The curvature at each clock transition, about 2,100 GHz/T², agrees with the two-level estimate (g<sub>Z</sub>μ<sub>B</sub>/h)²/Δ, so a larger Δ gives a flatter, better-protected minimum.</p>'+
 '<img src="images/blog/aniso-ct-fig2-clock-transitions.png" alt="Electronuclear levels of the HoW10 ground doublet and transition frequencies with four clock transitions" style="display:block;max-width:100%;height:auto;margin:18px auto 6px">'+
 '<p class="cap">Figure 2. (a) The ground doublet of HoW<sub>10</sub> split by the <sup>165</sup>Ho hyperfine interaction, with the field along the Ising axis. (b) Frequencies of the eight transitions that keep m<sub>I</sub>; the minima (dots, fields in mT) are the clock transitions. Calculated here from the published crystal-field parameters, g<sub>J</sub> = 1.25 and A = 830 MHz.</p>'+
 '<p>The same reading explains why clock transitions are sensitive to distortion. Δ scales as B(4,4)<sup>2</sup>, so anything that changes the small distortion behind B(4,4), including an applied electric field, moves the clock frequency. That is what made coherent electrical control of HoW<sub>10</sub> possible (<a href="https://doi.org/10.1038/s41567-021-01355-4">Liu et al., 2021</a>).</p>'+
 '<h2>4. How much to trust the computed gap</h2>'+
 '<p>The parameter that matters most here is also the smallest: B(4,4) is about 3 × 10<sup>−3</sup> cm<sup>−1</sup> in a multiplet that spans hundreds of cm<sup>−1</sup>, and the gap depends on its square. Small errors in geometry or correlation therefore change Δ a lot. In one Ho(III) complex, CASSCF predicted 56.1 GHz where high-field EPR measured 116.4 GHz (<a href="https://doi.org/10.1021/jacs.3c09353">Stewart et al., 2024</a>). In practice:</p>'+
 '<ul><li>use NEVPT2 or CASPT2 energies in the spin-orbit step, not just CASSCF;</li><li>compare the crystal structure and an optimised geometry, since tiny distortions control the off-diagonal terms;</li><li>trust trends between related complexes more than the absolute value of Δ.</li></ul>'+
 '<h2>5. In short</h2>'+
 '<ul><li>SINGLE_ANISO with <code>CRYS</code> gives the B(k,q) parameters of the ground J multiplet (k = 2, 4, 6; up to 27 terms).</li><li>q = 0 terms set the ladder and the Ising axis; q ≠ 0 terms mix m<sub>J</sub> by ±q and, for non-Kramers ions, open the tunnelling gap.</li><li>Δ, g<sub>Z</sub> and the hyperfine constant are enough to predict the clock-transition frequencies and fields.</li><li>The gap rests on very small off-diagonal parameters, so it is the most method-sensitive number in the whole output.</li></ul>'+
 '<h2>References</h2>'+
 '<ol style="font-size:16px"><li>L. F. Chibotaru, L. Ungur, Ab initio calculation of anisotropic magnetic properties of complexes. I. Unique definition of pseudospin Hamiltonians and their derivation, <i>J. Chem. Phys.</i> <b>137</b>, 064112 (2012). <a href="https://doi.org/10.1063/1.4739763">doi:10.1063/1.4739763</a></li><li>L. Ungur, L. F. Chibotaru, Ab initio crystal field for lanthanides, <i>Chem. Eur. J.</i> <b>23</b>, 3708–3718 (2017). <a href="https://doi.org/10.1002/chem.201605102">doi:10.1002/chem.201605102</a></li><li>C. Rudowicz, C. Y. Chung, The generalization of the extended Stevens operators to higher ranks and spins, and a systematic review of the tables of the tensor operators and their matrix elements, <i>J. Phys.: Condens. Matter</i> <b>16</b>, 5825–5847 (2004). <a href="https://doi.org/10.1088/0953-8984/16/32/018">doi:10.1088/0953-8984/16/32/018</a></li><li>M. Shiddiq, D. Komijani, Y. Duan, A. Gaita-Ariño, E. Coronado, S. Hill, Enhancing coherence in molecular spin qubits via atomic clock transitions, <i>Nature</i> <b>531</b>, 348–351 (2016). <a href="https://doi.org/10.1038/nature16984">doi:10.1038/nature16984</a></li><li>J. Liu, J. Mrozek, A. Ullah, Y. Duan, J. J. Baldoví, E. Coronado, A. Gaita-Ariño, A. Ardavan, Quantum coherent spin–electric control in a molecular nanomagnet at clock transitions, <i>Nat. Phys.</i> <b>17</b>, 1205–1209 (2021). <a href="https://doi.org/10.1038/s41567-021-01355-4">doi:10.1038/s41567-021-01355-4</a></li><li>R. Stewart, A. B. Canaj, S. Liu, E. Regincós Martí, A. Celmina, G. Nichol, H.-P. Cheng, M. Murrie, S. Hill, Engineering clock transitions in molecular lanthanide complexes, <i>J. Am. Chem. Soc.</i> <b>146</b>, 11083–11094 (2024). <a href="https://doi.org/10.1021/jacs.3c09353">doi:10.1021/jacs.3c09353</a></li><li>OpenMolcas documentation, SINGLE_ANISO. <a href="https://molcas.gitlab.io/OpenMolcas/sphinx/users.guide/programs/single_aniso.html">molcas.gitlab.io</a></li></ol>'},
{id:"Kramers-vs-NonKramers",img:"images/blog/placeholder.svg",date:"",
 title:"Kramers vs. Non-Kramers",
 sub:"Behaviour towards holding quantum states - COMING SOON",
 tags:["lanthanides","spin-qubits","quantum-states"],toc:true,
 body:'<p class="ph">Draft in progress. Full text coming soon.</p><h2>Overview</h2><p class="ph">To be written.</p>'}
];
