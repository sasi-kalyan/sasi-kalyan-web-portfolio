

function About() {

    const projects = [
        {
            title: "AI Fashion Studio",
            role: "Lead Developer",
            stack: "Java 17, Spring Boot 3, ReactJS, Python, TensorFlow, Stable Diffusion, PostgreSQL, Docker, Azure, GitHub Actions",
            description: "End-to-end GenAI fashion platform with custom Stable Diffusion image generation, TensorFlow pose estimation for real-time camera overlays, and a Spring Boot microservices backend on PostgreSQL in Azure.",
            link: "#"
        },
        {
            title: "Core Banking Migration (Java 8 to 21)",
            role: "Co-lead",
            stack: "Java 8, 11, 17, 21, Spring Boot, Oracle, Jenkins, Docker",
            description: "Co-led the legacy migration of core banking services to modern Java versions, with zero-defect production go-lives alongside architects and leads.",
            link: "#"
        },
        {
            title: "Prod-to-DR Sync and Health Monitoring",
            role: "Automation Engineer",
            stack: "Linux, Shell Scripting, rsync, Python",
            description: "Shell automation that syncs Production to DR and monitors server health across PROD, DR, UAT and DEV. Improved failover reliability, reduced configuration drift, and alerts the support team to failures without digging through logs.",
            link: "#"
        },
        {
            title: "AI-Assisted Banking Security Remediation",
            role: "Security Engineer",
            stack: "Java, Spring Security, Python, LLM-assisted code analysis",
            description: "Used AI-assisted analysis to find and remediate vulnerabilities across banking codebases, hardening input validation and guarding against unauthorised injection.",
            link: "#"
        }
    ]

    const skills = {
        "Languages": ["devicon-java-plain", "devicon-python-plain", "devicon-c-original", "devicon-cplusplus-plain", "devicon-rust-plain", "devicon-html5-plain", "devicon-css3-plain", "devicon-javascript-plain"],
        "Frameworks & APIs": ["devicon-spring-plain", "devicon-react-original", "devicon-apachekafka-original", "devicon-tensorflow-original"],
        "Cloud & DevOps": ["devicon-azure-plain", "devicon-docker-plain", "devicon-kubernetes-plain", "devicon-jenkins-plain", "devicon-githubactions-plain"],
        "Databases & Tools": ["devicon-oracle-plain", "devicon-mysql-plain", "devicon-postgresql-plain", "devicon-linux-plain", "devicon-git-plain", "devicon-github-plain", "devicon-maven-plain", "devicon-jira-plain", "devicon-postman-plain"],
    }

    return (
        <section className="mt-25 ml-5 mr-5 flex flex-col flex-1 gap-2">
            <section className="flex flex-col gap-3 border-b-1">
                <h1 className="text-3xl font-google-sans-code">$ echo "Hi, I'm Sasi Kalyan"</h1>
                <p className="text-sm">Java Full Stack Developer with 3 years of experience building core financial banking engines. I have built AI proofs of concept, contributed to architecture design for banking systems at Deutsche Bank AG, and co-led Java 8 to 17/21 legacy migrations with zero-defect production deployments. My focus is backend engineering, security remediation, and building reliable enterprise-grade systems.</p>
            </section>

            <section className="flex flex-col border-b-1 gap-2 py-5">
                <h2 className="text-2xl font-medium">Projects</h2>
                    <ul className="flex flex-col text-sm gap-2">{
                    
                        projects.map((project) => (
                            <li key={project.title} className="flex flex-col gap-1 border rounded p-3">
                                <div className="flex flex-wrap justify-between items-baseline">
                                    <strong>{project.title}</strong>
                                    <span className="text-xs">{project.role}</span>
                                </div>
                                <p className="text-xs text-gray-500">{project.stack}</p>
                                <p>{project.description}</p>
                                <a href={project.link} className="underline text-blue-500">View project</a>
                            </li>
                         ))
                    }
                    </ul>
            </section>

            <section className="flex flex-col border-b-1 py-5">
            <h2 className="text-2xl font-medium">Skills</h2>
            <table className="w-full border-separate border-spacing-y-5">
                <tbody>
                    {
                        Object.entries(skills).map(([category, icons]) => (
                            <tr key={category}>
                                <td className="text-md align-middle whitespace-nowrap text-sm">{category}</td>
                                {icons.map((icon, index) => (
                                    <td key={index} className="pr-6 align-middle">
                                        <i className={`${icon} text-2xl border px-2 py-2 rounded`}></i>
                                    </td>
                                ))}
                            </tr>   
                        ))
                    }
                </tbody>
            </table>
        </section>

        <section className="flex flex-col mb-5 border-b-1 py-5">
                <h2 className="text-2xl font-medium">Currently working on...</h2>
                <ul className="text-sm list-disc pl-5 flex flex-col gap-2">
                    <li><strong>Decentralized zero-trust UPI and document vault (Rust):</strong> designing a secure, citizen-facing vault for payments and identity documents, with zero-trust access control and end-to-end encryption.</li>
                    <li><strong>P2P mesh and offline-first communication bridge:</strong> building a peer-to-peer messaging layer that keeps communication working without internet, with store-and-forward sync once connectivity returns.</li>
                </ul>
        </section>

        <section className="flex flex-col mb-5 border-b-1 py-5">
                <h2 className="text-2xl font-medium">AI Experiments</h2>
                <p className="text-sm">I am building AI agents that automate repetitive developer work, and proof-of-concepts on how agents can help migrate legacy codebases to modern, vulnerability-free versions. I am also learning LLM and ML/DL internals by building small models from first principles.</p>
        </section>

        <section className="flex flex-col mb-5 border-b-1 py-5">
                <h2 className="text-2xl font-medium">Explore more...</h2>
                <p className="text-sm">My only goal is to build impactful software with my own knowledge rather than relying on AI alone, while continuously learning core engineering, architecture, and backend internals. You can find all my projects, including those in development, on <a href="https://github.com/" className="underline text-blue-500">GitHub</a>.</p>
        </section>
        </section>
    )
}

export default About;