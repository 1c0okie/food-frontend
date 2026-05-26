import React from 'react';

const reviews = [
  {
    id: 1,
    name: 'Theresa Webb',
    role: 'Food Vlogger',
    avatar: 'https://i.pravatar.cc/150?img=47',
    text: 'The food was exceptional and the service really professional. Pasta with shrimps was truly tasty and beef was melting.'
  },
  {
    id: 2,
    name: 'Zhofran Ardyan',
    role: 'Chef',
    avatar: 'https://i.pravatar.cc/150?img=11',
    text: 'The Beef Wellington is to die for! Their pastry chef is the most amazing talent we\'ve ever seen! Thank you for making our vacation very special!'
  },
  {
    id: 3,
    name: 'Annette Black',
    role: 'Food Vlogger',
    avatar: 'https://i.pravatar.cc/150?img=41',
    text: 'Really enjoyed our entire meal from start to finish. We opted for the 3 course brunch, we had an appetizer, main and finished it off with dessert.'
  },
  {
    id: 4,
    name: 'Jenny Wilson',
    role: 'Chef',
    avatar: 'https://i.pravatar.cc/150?img=44',
    text: 'Excellent quality of food. Good adult portions and very large kids portions. Salmon, steak, shrimp were all excellent. Salads were good. Reasonable prices.'
  }
];

const Testimonials = () => {
  return (
    <section className="mt-24 mb-16">
      <div className="text-center mb-12">
        <p className="text-primary-green font-bold text-sm mb-2">Testimonials</p>
        <h2 className="text-3xl font-extrabold text-primary-green mb-4">
          Let's hear some<br/>satisfactions
        </h2>
        <p className="text-gray-500 text-xs font-medium max-w-md mx-auto leading-relaxed">
          The number one restaurant you are looking for to quench your hunger or just want to taste delicious things.
        </p>
      </div>

      {/* Lưới Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {reviews.map(review => (
          <div key={review.id} className="bg-white p-6 rounded-2xl shadow-sm flex gap-4 items-start hover:shadow-md transition">
            <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover border border-gray-100 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-primary-green text-sm">{review.name}</h4>
              <p className="text-[10px] font-bold text-accent-yellow mb-2 uppercase tracking-wide">{review.role}</p>
              <p className="text-gray-500 text-xs leading-relaxed italic">"{review.text}"</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;