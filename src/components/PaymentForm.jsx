const PaymentForm = () => {
  return (
    <>
      <div className="bg-white text-black rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-2 text-green-800">
          Payment Form
        </h2>
        <form className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Card Number"
            className="px-3 py-1.5 rounded-md text-sm border border-gray-300"
          />
          <input
            type="text"
            placeholder="Expiry Date"
            className="px-3 py-1.5 rounded-md text-sm border border-gray-300"
          />
          <input
            type="text"
            placeholder="CVV"
            className="px-3 py-1.5 rounded-md text-sm border border-gray-300"
          />
          <button
            type="submit"
            className="mt-2 bg-green-700 hover:bg-green-600 font-bold text-white py-2 rounded-md text-sm"
          >
            PAY NOW
          </button>
        </form>
      </div>
    </>
  );
};

export default PaymentForm;
