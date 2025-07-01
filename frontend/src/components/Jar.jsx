import React from 'react';

const Jar = () => {
  return (
    <div style={styles.container}>
      <img
        src="/images/cookie.jpg"
        alt="Cookie"
        style={styles.image}
      />
      <h1 style={styles.title}>Sorry, the jar is empty.</h1>
      <p style={styles.text}>Place an order to earn cookies!</p>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#f3f4f6', // Tailwind's gray-100
  },
  image: {
    width: '12rem', // Tailwind's w-48
    height: '12rem', // Tailwind's h-48
    objectFit: 'cover',
    marginBottom: '2rem', // Tailwind's mb-8
  },
  title: {
    fontSize: '1.5rem', // Tailwind's text-2xl
    fontWeight: 'bold',
    color: '#1f2937', // Tailwind's text-gray-800
    marginBottom: '1rem', // Tailwind's mb-4
  },
  text: {
    fontSize: '1.125rem', // Tailwind's text-lg
    color: '#4b5563', // Tailwind's text-gray-600
  },
};

export default Jar;