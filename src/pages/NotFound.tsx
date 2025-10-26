import { Link } from "react-router"

export default function NotFound() {

    return <main className='not-found-page'>
        <section className="hero-section py-xxl">

            <div className="container px-md text-center py-xxl">
                <h1 className="mb-md text-primary">OOPS! that page can’t be found.</h1>
                <h4 className="mb-xxl">Return to the home page or check our blog below.</h4>

                <Link to="/" title="Back To Home" className="!no-underline">
                    Back To Home
                </Link>
            </div>
        </section>
    </main>
}