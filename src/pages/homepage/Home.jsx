import Hero from './sections/Hero'
import UserSolutionsSection from '../homepage/sections/UserSolutionsSection'


export default function Home() {
    return (
        <div className="homepage">
            <Hero />
            <UserSolutionsSection />
        </div>
    )
}