import Card from './components/Card'
import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7iq1rjeI1_G4jRG6O_uENX1rCbgsQeCAMw5ySJBerjQ&s=10",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi6U-KSnY_r4hsTsVxDuaaM1suHkBJRHcyaf65xF5PJQ&s=10",
    companyName: "Amazon",
    datePosted: "5 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqmnegaH7GG9MwjMg7MC8E8wh-AWlI7S7fLI-XlrkDDQ&s=10",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQimDzTYnpmjU3q3kPF9d6B1huHn6H7qwrl-lIrgojclQ&s=10",
    companyName: "Microsoft",
    datePosted: "3 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRduZVNLg_kNGvgZhtdv15W3OLpOKwMUPlEp-PD-yQXHA&s=10",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmZRSh2sRLYQPqhoHGjZ-0qgzkJDFElYRSN_P2E476cw&s=10",
    companyName: "Netflix",
    datePosted: "10 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$52/hr",
    location: "Surat, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6edJoXHavkBwpG6xCJpgdB1Las2yvu88BWCib0Iz8aQ&s=10",
    companyName: "IBM",
    datePosted: "4 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKmL0_cENbOypRFI9Wgyua5QU4Y0WZBcKmRrhwlRGwew&s=10",
    companyName: "Oracle",
    datePosted: "6 weeks ago",
    post: "Database Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$46/hr",
    location: "Surat, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeuSb1asI5aTr7NOszh66cf0sqJRgp96qHhnH6WyczhA&s=10",
    companyName: "Adobe",
    datePosted: "3 weeks ago",
    post: "Web Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$43/hr",
    location: "Ahemdabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCPg5qTqMiKeahPXNkUIpgCl3R5i8toh_gzwyyCe09QQ&s=10",
    companyName: "NVIDIA",
    datePosted: "8 weeks ago",
    post: "AI / Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Delhi, India"
  }
];

  return (
    <div className="app-shell">
      <Header />
      <main>
        <section className="jobs-intro" id="jobs">
          <p className="eyebrow">YOUR NEXT OPPORTUNITY STARTS HERE</p>
          <h1>Find a job you love.</h1>
          <p>Explore {jobOpenings.length} opportunities from teams building the future.</p>
        </section>
        <section className="parent" aria-label="Available jobs">
          {jobOpenings.map(function(elem, index){
            return <div key={index}>
                <Card company={elem.companyName} post={elem.post} brandlogo={elem.brandLogo} dateposted={elem.datePosted} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} />
              </div>
          })}
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
