import React from 'react';
import Slider from '../Component/Slider';
import FeaturedTasks from '../Component/FeaturedTasks';

const Home = () => {
    return (
        <div>

            {/* Slider  */}
            <div>
                <Slider></Slider>
            </div>

            {/* Featured Tasks Section */}
            <section>
                <FeaturedTasks></FeaturedTasks>
            </section>
        </div>
    );
};

export default Home;