const interviewTopics = {
    "Core Java": [
        {
            title: "Collections",
            smallSummary: "List, Set, Map, equals() and hashCode(), Comparable vs Comparator",
            summary: `
                <strong> List </strong><br>
                - Ordered collection that allows duplicates.<br>
                - ArrayList is for reading, LinkedList is for many insertions and deletions.<br>
                <strong> Set </strong><br>
                - Unordered collection that does not allow duplicates.<br>
                <strong> Map </strong><br>
                - Collection of key-value pairs.<br>
                <br>
                <strong> Equals and HashCode </strong><br>
                - equals() compares two objects for equality.<br>
                - hashCode() returns an integer hash code for an object.<br>
                Important: <br>
                If two objects are equal according to equals(), they must have the same hash code.<br>
                Aways remeber to override both methods when you override one of them.<br>
                <br>
                <strong> Comparable and Comparator </strong><br>
                - Comparable is used to define the natural ordering of objects.<br>
                - Comparator is used to define custom ordering.<br>
            `,
            questions: [
                {
                    question: "What is the difference between List, Set and Map in Java?",
                    answerHtml: `
                        <strong>List</strong> is an ordered collection that allows duplicates. <br>
                        <strong>Set</strong> is an unordered collection that does not allow duplicates. <br>
                        <strong>Map</strong> is a collection of key-value pairs.
                    `
                },
                {
                    question: "What is the difference between HashMap and Hashtable?",
                    answerHtml: "HashMap is not synchronized and allows null keys and values, while Hashtable is synchronized and does not allow null keys or values."
                },
                {
                    question: "What is the difference between Equals and HashCode methods in Java?",
                    answerHtml: "The equals() method is used to compare two objects for equality, while the hashCode() method returns an integer hash code for an object."
                },
                {
                    question: "What is the difference between Comparable and Comparator in Java?",
                    answerHtml: "Comparable is used to define the natural ordering of objects, while Comparator is used to define custom ordering."
                }
            ]
        },
        {
            title: "Streams API",
            smallSummary: "Functional programming, map, filter, reduce, collect",
            summary: `
                The Streams API in Java provides a functional approach to processing sequences of elements. It allows for operations such as map, filter, reduce, and collect to be performed on collections in a more concise and readable manner. <br>
                <br>
                <strong>Map</strong>: Transforms each element in the stream to another form. <br>
                <strong>Filter</strong>: Selects elements from the stream that match a given predicate. <br>
                - Like a for loop, but more concise and readable. <br>
                <strong>Reduce</strong>: Combines elements of the stream into a single result. <br>
                - exemple: summing a list of numbers. <br>
                <strong>Collect</strong>: Accumulates elements of the stream into a collection or other data structure. <br>
                <strong>Sorted</strong>: Returns a stream with elements sorted according to their natural order or a provided comparator. <br>
                <strong>Optional</strong>: A container object which may or may not contain a non-null value. It is used to avoid null checks and NullPointerExceptions. <br>
            `,
            questions: [
                {
                    question: "What is the difference between map and flatMap in Java Streams?",
                    answerHtml: `The map() method transforms each element in the stream to another form, while the flatMap() method is used to flatten a stream of collections into a single stream.`
                },
                {
                    question: "What is the difference between filter and map in Java Streams?",
                    answerHtml: "The filter() method selects elements from the stream that match a given predicate, while the map() method transforms each element in the stream to another form."
                },
                {
                    question: "What is the difference between stream() and parallelStream() in Java Streams?",
                    answerHtml: "The stream() method creates a sequential stream, while the parallelStream() method creates a parallel stream that can utilize multiple threads for processing."
                }
            ]
        },
        {
            title: "JVM",
            smallSummary: "JDK, JRE, JIT, Garbage Collection, ClassLoader, Garbage Collection",
            summary: `
                <strong>JVM</strong>: Java Virtual Machine, responsible for running Java bytecode. <br>
                <strong>JDK</strong>: Java Development Kit, includes the JRE and development tools. <br>
                <strong>JRE</strong>: Java Runtime Environment, includes the JVM and libraries to run Java applications. <br>
                <br>
                <strong>JVM Memory Structure: </strong><br>
                - Heap: Stores objects and class instances. <br>
                - Stack: Stores method call frames and local variables. <br>
                - Method Area: Stores class-level data, such as static variables and method code. <br>
                <br>
                <strong>Garbage Collection</strong>: Automatic memory management that reclaims memory used by objects that are no longer reachable. <br>
                <strong>ClassLoader</strong>: Responsible for loading classes into the JVM at runtime. <br>
                <strong>JIT Compiler</strong>: Just-In-Time compiler that compiles bytecode into native machine code for improved performance. <br>
            `,
            questions: [
                {
                    question: "How garbage collection works in Java?",
                    answerHtml: `Garbage collection in Java is an automatic process that reclaims memory used by objects that are no longer reachable by the application. The JVM periodically identifies and removes such objects from the heap, freeing up memory for other objects.`
                },
                {
                    question: "What is metaspace in Java?",
                    answerHtml: "Metaspace is a memory area in the JVM that stores class metadata. It replaced the PermGen space in Java 8 and later versions, allowing for dynamic resizing and better memory management."
                },
                {
                    question: "Explain what is heap and stack memory in Java.",
                    answerHtml: "Heap memory is used for dynamic memory allocation of objects and class instances, while stack memory is used for method call frames and local variables. The heap is shared among all threads, while each thread has its own stack."
                }
            ]
        },
        {
            title: "Multithreading",
            smallSummary: "Threads, Runnable, Callable, ExecutorService, Future, CompletableFuture, Synchronization, Deadlock, Volatile, Atomic Classes, Concurrent Collections",
            summary: `
                <strong>Thread</strong>: A thread is a lightweight unit of execution within a process. <br>
                <strong>Runnable</strong>: An interface that represents a task that can be executed by a thread. <br>
                <strong>Callable</strong>: An interface that represents a task that can return a result and throw exceptions. <br>
                <strong>ExecutorService</strong>: An interface that provides a higher-level replacement for managing threads and thread pools. <br>
                <strong>Future</strong>: Represents the result of an asynchronous computation. <br>
                <strong>CompletableFuture</strong>: A class that represents a future result of an asynchronous computation and allows for chaining and combining multiple futures. <br>
                <strong>Synchronization</strong>: A mechanism to control access to shared resources by multiple threads to prevent data inconsistency. <br>
                <strong>Deadlock</strong>: A situation where two or more threads are blocked forever, waiting for each other to release resources. <br>
                <strong>Volatile</strong>: A keyword that indicates that a variable's value may be modified by multiple threads and ensures visibility of changes across threads. <br>
                <strong>Atomic Classes</strong>: Classes that provide atomic operations on single variables, ensuring thread safety without using synchronization. <br>
                <strong>Concurrent Collections</strong>: Thread-safe collections that allow concurrent access and modifications by multiple threads. <br>
            `,
            questions: [
                {
                    question: "What is the difference between a thread and a process?",
                    answerHtml: "A process is an independent program in execution, while a thread is a lightweight unit of execution within a process. Threads share the same memory space, while processes have separate memory spaces."
                }
            ]
        },
    ],
    Springboot: [
        {
            title: "Spring IoC e Dependency Injection",
            summary: "Spring gerencia a criação e injeção de dependências através do container IoC.",

            questions: [
                {
                    question: "O que é Inversão de Controle (IoC)?",
                    answerHtml: "É o princípio onde o framework controla a criação e gerenciamento dos objetos."
                },
                {
                    question: "Qual a diferença entre @Component e @Service?",
                    answerHtml: "Ambos registram beans, mas @Service possui semântica específica para camada de negócio."
                }
            ]
        },
        {
            title: "Spring Boot Starter",
            summary: "Os Starters simplificam a configuração de dependências para funcionalidades específicas.",

            questions: [
                {
                    question: "O que é um Spring Boot Starter?",
                    answerHtml: "É um conjunto pré-configurado de dependências para um determinado recurso."
                },
                {
                    question: "Qual o benefício dos Starters?",
                    answerHtml: "Reduzir configuração manual e facilitar a padronização do projeto."
                }
            ]
        }
    ],

    Angular: [
        {
            title: "Components",
            summary: "Componentes são os principais blocos de construção de uma aplicação Angular.",

            questions: [
                {
                    question: "O que é um Component?",
                    answerHtml: "É uma classe responsável por controlar uma parte da interface."
                },
                {
                    question: "Qual a função do decorator @Component?",
                    answerHtml: "Ele define os metadados do componente como template e estilos."
                }
            ]
        },
        {
            title: "Dependency Injection",
            summary: "Angular possui um mecanismo nativo de injeção de dependências para serviços.",

            questions: [
                {
                    question: "O que é Dependency Injection?",
                    answerHtml: "É uma técnica para fornecer dependências sem acoplamento direto."
                },
                {
                    question: "Para que serve o @Injectable?",
                    answerHtml: "Marca uma classe para ser gerenciada pelo sistema de injeção do Angular."
                }
            ]
        }
    ]
};