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
                <strong>JRE</strong>: Java Runtime Environment, includes the JVM and libraries to run Java applications. <br>
                <strong>JDK</strong>: Java Development Kit, includes the JRE and development tools. <br>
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
                    question: "Explain important methods of <strong>CompletableFuture</strong> class.",
                    answerHtml: `
                        <strong>thenApply()</strong>: Transforms the result of a CompletableFuture when it completes. <br>
                        <strong>thenAccept()</strong>: Consumes the result of a CompletableFuture when it completes, without returning a new value. <br>
                        <strong>thenRun()</strong>: Executes a Runnable when the CompletableFuture completes, without consuming the result. <br>
                        <strong>thenCombine()</strong>: Combines the results of two CompletableFutures when both complete. <br>
                        <strong>thenCompose()</strong>: Chains two CompletableFutures, where the second depends on the result of the first. <br>
                        <strong>exceptionally()</strong>: Handles exceptions that occur during the execution of a CompletableFuture. <br>
                    `
                },
                {
                    question: "What is the difference between a thread and a process?",
                    answerHtml: "A process is an independent program in execution, while a thread is a lightweight unit of execution within a process. Threads share the same memory space, while processes have separate memory spaces."
                },
                {
                    question: "What is the difference between Future and CompletableFuture in Java?",
                    answerHtml: "Future represents the result of an asynchronous computation and allows for blocking to retrieve the result, while CompletableFuture provides a more flexible and non-blocking approach, allowing for chaining and combining multiple futures."
                }
            ]
        },
        {
            title: "SOLID Principles",
            smallSummary: "Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion",
            summary: `
                <strong>Single Responsibility Principle (SRP)</strong>: A class should have only one reason to change, meaning it should have only one responsibility. <br>
                <strong>Open/Closed Principle (OCP)</strong>: Software entities (classes, modules, functions, etc.) should be open for extension but closed for modification. <br>
                <strong>Liskov Substitution Principle (LSP)</strong>: Objects of a superclass should be replaceable with objects of a subclass without affecting the correctness of the program. <br>
                <strong>Interface Segregation Principle (ISP)</strong>: Clients should not be forced to depend on interfaces they do not use. Instead, multiple specific interfaces are preferred over a single general-purpose interface. <br>
                <strong>Dependency Inversion Principle (DIP)</strong>: High-level modules should not depend on low-level modules. Both should depend on abstractions. Abstractions should not depend on details. Details should depend on abstractions. <br>
            `,
            questions: [
                {
                    question: "Name a real-world example of the Single Responsibility Principle.",
                    answerHtml: "A class that handles user authentication should not also handle user profile management. Each class should have a single responsibility."
                },
                {
                    question: "Name a real-world example of the Open/Closed Principle.",
                    answerHtml: "A payment processing system that allows adding new payment methods (like credit card, PayPal, etc.) without modifying the existing code for other payment methods."
                },
                {
                    question: "Name a real-world example of the Liskov Substitution Principle.",
                    answerHtml: "If you have a class Bird and a subclass Penguin, you should be able to replace Bird with Penguin without affecting the behavior of the program, as long as Penguin adheres to the expected behavior of Bird."
                },
                {
                    question: "Name a real-world example of the Interface Segregation Principle.",
                    answerHtml: "A printer interface that has separate methods for printing, scanning, and faxing. A simple printer class should not be forced to implement methods for scanning and faxing if it only supports printing."
                },
                {
                    question: "Name a real-world example of the Dependency Inversion Principle.",
                    answerHtml: "A high-level module for processing orders should depend on an abstract interface for payment processing, rather than a concrete implementation of a specific payment method. This allows for flexibility in changing payment methods without modifying the order processing code."
                }
            ]
        }
    ],
    Springboot: [
        {
            title: "Spring Boot Fundamentals",
            smallSummary: "What is Spring Boot, Auto Configuration, Starters, Controller Inversion, Dependency Injection, Annotation-based, Bean Lifecycle, Cache",
            summary: `
                <strong>Spring Boot</strong>: A framework that simplifies the development of Spring applications by providing default configurations and reducing boilerplate code. <br>
                <strong>Auto Configuration</strong>: Automatically configures your Spring application based on the dependencies you have added to the project. <br>
                <strong>Starters</strong>: Predefined sets of dependencies that simplify the setup of common functionalities in a Spring Boot application. <br>
                <strong>Controller Inversion</strong>: A design principle where the control of the flow of a program is inverted, allowing for more flexible and decoupled code. <br>
                <strong>Dependency Injection</strong>: A design pattern that allows for the injection of dependencies into a class, promoting loose coupling and easier testing. <br>
                <strong>Annotation-based</strong>: Spring Boot uses annotations to configure and manage beans, making it easier to define and customize application behavior. <br>
                <strong>Bean Lifecycle</strong>: The lifecycle of a Spring bean includes instantiation, dependency injection, initialization, and destruction. <br>
                <strong>Cache</strong>: Spring Boot provides caching support to improve application performance by storing frequently accessed data in memory. <br>
            `,
            questions: [
                {
                    question: "What is the difference between Spring framework and Spring Boot?",
                    answerHtml: "Spring Boot is a framework that simplifies the development of Spring applications by providing default configurations and reducing boilerplate code, while the Spring framework is a comprehensive programming and configuration model for Java applications."
                },
                {
                    question: "What happens during the Spring Boot application startup?",
                    answerHtml: "During the Spring Boot application startup, the application context is created, beans are instantiated and injected, auto-configuration is applied based on the dependencies, and the application is ready to handle requests."
                },
                {
                    question: "How dependency injection works in Spring Boot?",
                    answerHtml: "Dependency injection in Spring Boot works by using annotations such as @Autowired to automatically inject dependencies into a class. The Spring container manages the lifecycle of beans and resolves dependencies based on the configuration and annotations."
                },
                {
                    question: "What is the difference between @Component and @Service?",
                    answerHtml: "Both register beans, but @Service has specific semantics for the business layer."
                },
                {
                    question: "How the Auto Configuration works internally in Spring Boot?",
                    answerHtml: "Auto Configuration in Spring Boot works by scanning the classpath for specific dependencies and applying default configurations based on those dependencies. It uses conditional annotations to determine which configurations to apply, allowing for a flexible and customizable application setup."
                },
                {
                    question: "Explain the complete lifecycle of a Spring Bean.",
                    answerHtml: "The lifecycle of a Spring bean includes instantiation, dependency injection, initialization, and destruction. The bean is created by the Spring container, dependencies are injected, initialization methods are called, and finally, the bean is destroyed when the application context is closed."
                }
            ]
        },
        {
            title: "RESTful APIs",
            smallSummary: "What are RESTful APIs?, Main annotations, Request Mapping, ResponseEntity, Exception Handling, HATEOAS, Validation, Actuators",
            summary: `
                <strong>RESTful APIs</strong>: Representational State Transfer (REST) is an architectural style for designing networked applications. RESTful APIs use HTTP methods to perform CRUD operations on resources. <br>
                <strong>Main Annotations</strong>: @RestController, @RequestMapping, @GetMapping, @PostMapping, @PutMapping, @DeleteMapping. <br>
                <strong>Request Mapping</strong>: Maps HTTP requests to handler methods in a controller. <br>
                <strong>ResponseEntity</strong>: Represents the entire HTTP response, including status code, headers, and body. <br>
                <strong>Exception Handling</strong>: Spring Boot provides mechanisms for handling exceptions and returning appropriate HTTP responses. <br>
                <strong>HATEOAS</strong>: Hypermedia as the Engine of Application State, a constraint of REST that allows clients to navigate the API through hyperlinks provided in responses. <br>
                <strong>Validation</strong>: Spring Boot provides mechanisms for validating input data and returning appropriate HTTP responses. <br>
                <strong>Actuators</strong>: Spring Boot Actuator provides production-ready features for monitoring and managing applications, such as health checks, metrics, and environment information. <br>
            `,
            questions: [
                {
                    question: "What are APIs REST stateless?",  
                    answerHtml: "REST APIs are stateless, meaning that each request from a client to the server must contain all the information needed to understand and process the request. The server does not store any client context between requests."
                }
            ]
        },
        {
            title: "Spring Data JPA",
            smallSummary: "What is Spring Data JPA?, Hibernate, Lazy vs Eager Loading, N+1 Problem, Transactions",
            summary: `
                <strong>Spring Data JPA</strong>: A part of the Spring Data project that simplifies the implementation of JPA-based repositories. <br>
                <strong>Hibernate</strong>: An ORM framework that implements JPA and provides additional features for database interaction. <br>
                <strong>Lazy vs Eager Loading</strong>: Lazy loading defers the loading of related entities until they are accessed, while eager loading loads related entities immediately. <br>
                <strong>N+1 Problem</strong>: A performance issue that occurs when executing a query for each related entity, leading to multiple database queries. <br>
                <strong>Transactions</strong>: A mechanism to ensure data consistency and integrity by grouping multiple database operations into a single unit of work. <br>
            `,
            questions: [
                {
                    question: "What is Spring Data JPA?",
                    answerHtml: "Spring Data JPA is a part of the Spring Data project that simplifies the implementation of JPA-based repositories."
                },
                {
                    question: "Describe JPQL and its advantages.",
                    answerHtml: "JPQL (Java Persistence Query Language) is a query language used to perform database operations on JPA entities. It allows for database-agnostic queries and supports object-oriented concepts."
                },
                {
                    question: "How to avoid the N+1 problem in JPA?",
                    answerHtml: "Use JOIN FETCH in JPQL queries or configure entity relationships with FetchType.EAGER to load related entities in a single query."
                },
                {
                    question: "What is dirty checking in JPA?",
                    answerHtml: "Dirty checking is a mechanism in JPA that automatically detects changes made to managed entities and synchronizes those changes with the database during the transaction commit."
                },
                {
                    question: "When do we use DTOs instead of entities in Spring Data JPA?",
                    answerHtml: "DTOs (Data Transfer Objects) are used to transfer data between layers of an application, especially when you want to avoid exposing the internal structure of entities or when you need to aggregate data from multiple sources."
                },
                {
                    question: "Why does internal call break @Transactional in Spring Boot?",
                    answerHtml: "Internal calls to methods annotated with @Transactional do not go through the Spring proxy, which means that the transaction management is not applied. To ensure that @Transactional works, the method should be called from an external bean or use self-injection."
                }
            ]
        },
        {
            title: "Spring Security",
            smallSummary: "What is Spring Security?, Authentication, Authorization, JWT, OAuth2, CSRF Protection, Profiles",
            summary: `
                <strong>Spring Security</strong>: A comprehensive security framework for Java applications, providing authentication and authorization capabilities. <br>
                <strong>Authentication</strong>: The process of verifying the identity of a user or system. <br>
                <strong>Authorization</strong>: The process of determining what resources a user can access. <br>
                <strong>JWT</strong>: JSON Web Tokens are an open standard for creating tokens that can be used to authenticate users across different systems. <br>
                <strong>OAuth2</strong>: An open standard for authorization that allows third-party applications to obtain limited access to an HTTP service. <br>
                <strong>CSRF Protection</strong>: Measures to prevent Cross-Site Request Forgery attacks by ensuring that requests are coming from the same origin. <br>
                <strong>Profiles</strong>: A way to group configuration settings in Spring applications, allowing for different configurations based on the environment. <br>
            `,
            questions: [
                {
                    question: "What is Spring Security?",
                    answerHtml: "Spring Security is a comprehensive security framework for Java applications, providing authentication and authorization capabilities."
                }
            ]   
        },
        {
            title: "Advanced Topics",
            smallSummary: "AOP, Microservices, Spring Cloud, Circuit Breaker, Service Discovery, Load Balancing",
            summary: `
                <strong>AOP</strong>: Aspect-Oriented Programming is a programming paradigm that allows for the separation of cross-cutting concerns, such as logging and security, from the main business logic. <br>
                <strong>Microservices</strong>: An architectural style that structures an application as a collection of small, loosely coupled services that can be developed, deployed, and scaled independently. <br>
                <strong>Spring Cloud</strong>: A set of tools and frameworks for building cloud-native applications, providing features such as service discovery, configuration management, and circuit breakers. <br>
                <strong>Circuit Breaker</strong>: A design pattern that prevents a service from being overwhelmed by requests when it is experiencing failures, allowing it to recover gracefully. <br>
                <strong>Service Discovery</strong>: A mechanism that allows services to find and communicate with each other in a distributed system. <br>
                <strong>Load Balancing</strong>: The process of distributing incoming network traffic across multiple servers to ensure high availability and reliability. <br>
            `,
            questions: [
                {
                    question: "What is AOP in Spring?",
                    answerHtml: "AOP (Aspect-Oriented Programming) is a programming paradigm that allows for the separation of cross-cutting concerns, such as logging and security, from the main business logic."
                },
                {
                    question: "What is the difference between Monolithic and Microservices architecture?",
                    answerHtml: "Monolithic architecture is a single, tightly coupled application, while microservices architecture is a collection of small, loosely coupled services that can be developed, deployed, and scaled independently."
                }
            ]
        }
    ],

    Angular: [
        {
            title: "Angular Fundamentals",
            smallSummary: "Components, Modules, Services, Dependency Injection, Directives, Pipes, Routing",
            summary: `
                <strong>Components</strong>: The building blocks of an Angular application, responsible for rendering the UI and handling user interactions. <br>
                <strong>Modules</strong>: Containers for organizing related components, services, and other code in an Angular application. <br>
                <strong>Services</strong>: Singleton objects that provide functionality and data to components, promoting code reusability and separation of concerns. <br>
                <strong>Dependency Injection</strong>: A design pattern that allows for the injection of dependencies into a class, promoting loose coupling and easier testing. <br>
                <strong>Directives</strong>: Instructions in the DOM that modify the behavior or appearance of elements. <br>
                <strong>Pipes</strong>: Transform data in templates, allowing for formatting and manipulation of values. <br>
            `,
            questions: [
                {
                    question: "What is the difference between Angular and AngularJS?",
                    answerHtml: "Angular is a complete rewrite of AngularJS, with improved performance, a component-based architecture, and support for modern web development practices."
                },
                {
                    question: "What is the difference between a component and a directive in Angular?",
                    answerHtml: "A component is a building block of an Angular application that encapsulates the UI and behavior, while a directive is an instruction in the DOM that modifies the behavior or appearance of elements."
                },
                {
                    question: "What is the difference between a service and a factory in Angular?",
                    answerHtml: "A service is a singleton object that provides functionality and data to components, while a factory is a function that returns an object or value. Services are typically used for shared functionality, while factories are used for creating new instances of objects."
                }
            ]
        },
        {
            title: "Advanced Topics",
            smallSummary: "RxJS, NgRx, State Management, Lazy Loading",
            summary: `
                <strong>RxJS</strong>: A library for reactive programming using Observables, allowing for asynchronous data streams and event handling. <br>
                <strong>NgRx</strong>: A state management library for Angular applications, based on the Redux pattern, providing a centralized store for application state. <br>
            `,
            questions: [
                {
                    question: "What is the difference between RxJS and NgRx?",
                    answerHtml: "RxJS is a library for reactive programming using Observables, while NgRx is a state management library for Angular applications based on the Redux pattern."
                },
                {
                    question: "Explain the principal concepts of NgRx.",
                    answerHtml: `
                        <strong>Store</strong>: A centralized state container that holds the application state. <br>
                        <strong>Actions</strong>: Events that represent something that happened in the application. <br>
                        <strong>Reducers</strong>: Pure functions that update the state based on actions. <br>
                        <strong>Selectors</strong>: Functions that extract specific pieces of state from the store. <br>
                        <strong>Effects</strong>: Side effects that handle asynchronous operations and interact with external services. <br>
                    `
                },
                {
                    question: "Explain a real-world example of using NgRx in an Angular application.",
                    answerHtml: "In an e-commerce application, NgRx can be used to manage the state of the shopping cart. Actions can be dispatched to add or remove items from the cart, and the state can be updated in a centralized store. Components can subscribe to the store to display the current cart contents and total price."
                }
            ]
        }
    ],
    "CI/CD": [
        {
            title: "CI/CD Fundamentals",
            smallSummary: "Continuous Integration, Continuous Delivery, Continuous Deployment, Pipelines, Version Control, Build Automation",
            summary: `
                <strong>Continuous Integration (CI)</strong>: A development practice where developers integrate code into a shared repository frequently, often multiple times a day. Each integration is verified by an automated build and tests to detect errors quickly. <br>
                <strong>Continuous Delivery (CD)</strong>: The practice of ensuring that code changes can be released to production at any time. <br>
                <strong>Continuous Deployment</strong>: The practice of automatically deploying all code changes to production after they have been tested.
            `,
            questions: [
                {
                    question: "What is the difference between Continuous Delivery and Continuous Deployment?",
                    answerHtml: "Continuous Delivery ensures that code changes can be released to production at any time, while Continuous Deployment automatically deploys all code changes to production after they have been tested."
                },
                {
                    question: "What are the benefits of using CI/CD?",
                    answerHtml: "The benefits of using CI/CD include faster time-to-market, improved code quality, reduced risk of deployment failures, and increased developer productivity."
                }
            ]
        },
        {
            title: "State Management",
            smallSummary: "terraform.tfstate, Lifecycle, Modules, Security",
            summary: `
                <strong>State Management</strong>: In CI/CD, state management refers to the process of tracking and managing the state of infrastructure and applications. This includes maintaining a record of the current configuration, dependencies, and versions of components. <br>
                <strong>terraform.tfstate</strong>: A file that stores the state of the infrastructure managed by Terraform. It is used to track changes and ensure that the desired state is maintained. <br>
                <strong>Lifecycle</strong>: The lifecycle of a CI/CD pipeline includes stages such as build, test, deploy, and monitor. Each stage has specific tasks and responsibilities to ensure the successful delivery of software. <br>
                <strong>Modules</strong>: Reusable components in CI/CD pipelines that encapsulate specific functionality or configurations. Modules help in maintaining consistency and reducing duplication across pipelines. <br>
                <strong>Security</strong>: Security in CI/CD involves implementing measures to protect code, data, and infrastructure from unauthorized access and vulnerabilities. This includes secure coding practices, access controls, and regular security assessments.
            `,
            questions: [
                {
                    question: "What is the purpose of the terraform.tfstate file?",
                    answerHtml: "The terraform.tfstate file stores the state of the infrastructure managed by Terraform. It is used to track changes and ensure that the desired state is maintained."
                },
                {
                    question: "What are the key stages in a CI/CD pipeline?",
                    answerHtml: "The key stages in a CI/CD pipeline are build, test, deploy, and monitor."
                }
            ]
        }
    ],
    AWS: [
        {
            title: "AWS Fundamentals",
            smallSummary: "VPC, Security Groups, IAM, EC2, ECS/EKS, Lambda",
            summary: `
                <strong>VPC</strong>: Virtual Private Cloud, a logically isolated section of the AWS cloud where you can launch AWS resources in a virtual network. <br>
                <strong>Security Groups</strong>: Virtual firewalls that control inbound and outbound traffic for AWS resources. <br>
                <strong>IAM</strong>: Identity and Access Management, a service that helps you securely control access to AWS resources. <br>
                <strong>EC2</strong>: Elastic Compute Cloud, a web service that provides resizable compute capacity in the cloud. <br>
                <strong>ECS/EKS</strong>: Elastic Container Service and Elastic Kubernetes Service, services for running and managing containerized applications. <br>
                <strong>Lambda</strong>: A serverless compute service that lets you run code without provisioning or managing servers.
            `,
            questions: [
                {
                    question: "What is a VPC in AWS?",
                    answerHtml: "A VPC (Virtual Private Cloud) is a logically isolated section of the AWS cloud where you can launch AWS resources in a virtual network."
                },
                {
                    question: "What is the purpose of Security Groups in AWS?",
                    answerHtml: "Security Groups act as virtual firewalls that control inbound and outbound traffic for AWS resources."
                }
            ]
        }
    ]
};