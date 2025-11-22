"use client";
import React from 'react';

export default function Page() {
  const [scrolled, setScrolled] = React.useState(false);
  
  const [formData, setFormData] = React.useState({"name": "", "email": "", "phone": "", "event_details": "", "food_type": "", "pickup_address": "", "pickup_date": "", "pickup_time": "", "special_notes": ""});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState(null);

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const { submitForm } = await import('../lib/supabase');
      await submitForm(formData);
      setSubmitStatus('success');
      setFormData({"name": "", "email": "", "phone": "", "event_details": "", "food_type": "", "pickup_address": "", "pickup_date": "", "pickup_time": "", "special_notes": ""});
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="min-h-screen">
      <nav className={`fixed top-0 w-full backdrop-blur-lg z-50 border-b transition-all ${scrolled ? 'py-3' : 'py-4'}`} style={{borderColor: '#334155', background: '#0f172aee'}}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold" style={{color: '#6366f1'}}>
            Startup NPO
          </h1>
          <button className="px-6 py-2 rounded-lg font-semibold" style={{background: '#6366f1'}}>
            Get Started
          </button>
        </div>
      </nav>

      <main className="pt-20">
        
        <section className="text-center py-32 px-6">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">Turn Event Leftovers Into Lifesaving Meals</h1>
          <p className="text-2xl opacity-90 mb-10 max-w-3xl mx-auto">Connect your events to underprivileged communities by donating surplus food effortlessly and making an immediate impact.</p>
          <div className="flex gap-4 justify-center">
            <button className="px-10 py-4 text-xl font-bold rounded-xl" style={{{background: '#6366f1'}}}>
              Donate Your Event Food Now
            </button>
            <button className="px-10 py-4 text-xl font-semibold rounded-xl border-2" style={{{borderColor: '#334155'}}}>
              Learn How It Works
            </button>
          </div>
        </section>

        <section className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold mb-3">Seamless Donations</h3>
            <p className="opacity-80">Easily schedule food pickups after your event, and we’ll take care of the rest.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-2xl font-bold mb-3">Real-Time Impact Stats</h3>
            <p className="opacity-80">Track where your food goes and see the lives you’ve impacted with live updates.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">🌍</div>
            <h3 className="text-2xl font-bold mb-3">Reduce Food Waste</h3>
            <p className="opacity-80">Contribute to a sustainable future by making sure surplus food doesn’t go to waste.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">🚛</div>
            <h3 className="text-2xl font-bold mb-3">Fast Pickups</h3>
            <p className="opacity-80">Our volunteers and partners ensure quick, efficient food pickups post-event.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">💡</div>
            <h3 className="text-2xl font-bold mb-3">AI-Driven Matching</h3>
            <p className="opacity-80">Our AI matches your donation to nearby communities in urgent need.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-2xl font-bold mb-3">Community Partnerships</h3>
            <p className="opacity-80">Join hands with trusted NGOs and distribution networks to make a difference.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-2xl font-bold mb-3">Simple Process</h3>
            <p className="opacity-80">Save time with an intuitive platform designed for ease of use.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">💚</div>
            <h3 className="text-2xl font-bold mb-3">Make an Impact</h3>
            <p className="opacity-80">Transform surplus food from waste into smiles and full stomachs.</p>
          </div>
          </div>
        </section>

        <section className="py-24 max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12">Testimonials</h2>
          <div className="grid md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic">"Startup NPO made it so easy to donate surplus food from our annual gala. Seeing the impact in real time was truly rewarding!"</p>
            <div className="font-bold">Emily Richards</div>
            <div className="opacity-70">Corporate Event Manager</div>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic">"Our leftover food helped feed over 200 people! Startup NPO is a game-changer for event sustainability."</p>
            <div className="font-bold">Rahul Mishra</div>
            <div className="opacity-70">Wedding Planner</div>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic">"Being part of this mission has shown me how even small efforts can make big changes. Highly recommend them!"</p>
            <div className="font-bold">Sophia Nguyen</div>
            <div className="opacity-70">Volunteer</div>
          </div>
          </div>
        </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-xl text-center opacity-80 mb-12">We'd love to hear from you</p>
          <div className="rounded-2xl p-10" style={{background: '#1e293b'}}>
            <form onSubmit={{handleSubmit}} className="space-y-6">
              
              <div>
                <label className="block mb-2 font-semibold">Full Name *</label>
                <input 
                  type="text"
                  name="name"
                  required
                  value={{formData.name}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Email Address *</label>
                <input 
                  type="email"
                  name="email"
                  required
                  value={{formData.email}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Phone Number *</label>
                <input 
                  type="tel"
                  name="phone"
                  required
                  value={{formData.phone}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Event Details *</label>
                <textarea 
                  name="event_details"
                  required
                  value={{formData.event_details}}
                  onChange={{handleFormChange}}
                  rows="4"
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Provide details about the event (e.g., type, location, number of guests)"
                ></textarea>
              </div>

              <div>
                <label className="block mb-2 font-semibold">Type of Food *</label>
                <select 
                  name="food_type"
                  required
                  value={{formData.food_type}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}>
                  <option value="">Select...</option>
                  <option value="Vegetarian">Vegetarian</option><option value="Non-Vegetarian">Non-Vegetarian</option><option value="Mixed">Mixed</option><option value="Desserts">Desserts</option><option value="Beverages">Beverages</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 font-semibold">Pickup Address *</label>
                <textarea 
                  name="pickup_address"
                  required
                  value={{formData.pickup_address}}
                  onChange={{handleFormChange}}
                  rows="4"
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Enter the address where the food will be picked up"
                ></textarea>
              </div>

              <div>
                <label className="block mb-2 font-semibold">Pickup Date *</label>
                <input 
                  type="date"
                  name="pickup_date"
                  required
                  value={{formData.pickup_date}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Select a date for the food pickup"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Pickup Time *</label>
                <input 
                  type="text"
                  name="pickup_time"
                  required
                  value={{formData.pickup_time}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Choose a time for the pickup"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Special Notes</label>
                <textarea 
                  name="special_notes"
                  
                  value={{formData.special_notes}}
                  onChange={{handleFormChange}}
                  rows="4"
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Add any specific instructions or details"
                ></textarea>
              </div>
              
              {{submitStatus === 'success' && (
                <div className="rounded-lg p-4 text-center font-semibold" style={{{background: '#10b981', color: 'white'}}}>
                  ✓ Message sent successfully!
                </div>
              )}}
              
              {{submitStatus === 'error' && (
                <div className="rounded-lg p-4 text-center font-semibold" style={{{background: '#ef4444', color: 'white'}}}>
                  ✗ Error sending message. Please try again.
                </div>
              )}}
              
              <button 
                type="submit" 
                disabled={{isSubmitting}}
                className="w-full rounded-lg px-8 py-4 font-bold disabled:opacity-50"
                style={{{background: '#6366f1'}}}>
                {{isSubmitting ? 'Submitting...' : 'Submit'}}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t py-8" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6 text-center opacity-70">
          <p>© 2024 Startup NPO • Built with AI</p>
        </div>
      </footer>
    </div>
  );
}