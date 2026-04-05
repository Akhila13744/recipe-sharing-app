export default function BookingPage() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-orange-600">Book a Cooking Session</h1>
      <div className="grid gap-4">
        <div className="p-4 border rounded-lg shadow-sm bg-white">
          <h3 className="font-bold text-lg">South Indian Breakfast Masterclass</h3>
          <p className="text-gray-600">Learn to make perfect idlis and sambar.</p>
          <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded">Book Now</button>
        </div>
        
        <div className="p-4 border rounded-lg shadow-sm bg-white">
          <h3 className="font-bold text-lg">Italian Pasta Workshop</h3>
          <p className="text-gray-600">Handmade fettuccine from scratch.</p>
          <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded">Book Now</button>
        </div>
      </div>
    </div>
  );
}