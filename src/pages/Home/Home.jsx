import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Banner from '../../components/Banner/Banner';
import Row from '../../components/Row/Row';
import { categories } from '../../services/api';

const Home = () => {
    return (
        <div className="home">
            <Navbar />
            <Banner />
            {categories.map((category) => (
                <Row
                    key={category.slug}
                    title={category.title}
                    movies={category.items}
                />
            ))}
        </div>
    );
};

export default Home;
