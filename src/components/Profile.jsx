

function Profile() {

    const techSkills = {
        "Prog Lang" : ["Java 8/11/17/21", "Python", "C Programming", "SQL", ],
        "Frameworks" : ["Spring Framework", "SpringBoot", "React.js"],
        "Databases" : ["Oracle", "PostgreSQL", "MongoDB"],
        "DevOps & Cloud": ["Docker", "Kubernetes", "Azure", "Jenkins"],
    };

    return (

        <div className="profile-container">
                
            <div className="profile-header">
                <h1>Sasi Kalyan Kanakam</h1>
                <p>Fullstack Developer</p>
                <p>Building scalable enterprise backend systems, cloud-native applications, and modern web experiences. Passionate about Java, Spring Boot, Microservices, DevOps, and Azure Cloud. Actively exploring AI-assisted engineering, Generative AI tools, frontend technologies, and automation to deliver high-quality software solutions that solve real-world business problems.</p>
            </div>

            <div className="profile-generic">
                {/* {
                    Array.from({ length: 2 }).map((_, index) => (
                        <div key={index} className="profile-generic-item">
                            <h2>duis aute irure</h2>
                            <p>lorem ipsum dolor sit amet</p>
                            <ul>
                                <li><a href="#">link</a></li>
                                <li><a href="#">link</a></li>
                                <li><a href="#">link</a></li>
                            </ul>
                        </div>
                    ))
                } */}

                <div className="profile-experience-item">
                    <h3>Experience</h3>
                    <p>Software Developer | HCLTech, Bengaluru</p>
                    <ul>
                        <li>• Developing and modernizing enterprise banking applications using Java, Spring Boot, Microservices, Azure, and DevOps tools. Delivered zero-downtime migrations, CI/CD automation, and database optimizations while leveraging AI-assisted engineering to improve productivity and code quality.</li>
                    </ul>
                </div>

                <div className="profile-projects-item">
                    <h3>Featured Projects</h3>
                    <ul>
                        <li><span>→ &nbsp;</span><a href="#">AI Fashion Studio</a></li>
                        {/* <li><span>→ &nbsp;</span><a href="#">...</a></li>
                        <li><span>→ &nbsp;</span><a href="#">...</a></li> */}
                    </ul>
                </div>
            </div>

            <h2>Technical Skills</h2>
            <div className="profile-tech-container">
                
                {Object.entries(techSkills).map(([category, skills]) => (
                    <div key={category} className="profile-tech-category">
                        <h3>{category}</h3>
                        <ul>
                            {skills.map((skill) => (
                                <li key={skill}>→ &nbsp; {skill}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    
    )
}

export default Profile;