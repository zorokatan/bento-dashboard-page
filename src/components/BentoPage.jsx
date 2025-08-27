import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import YouTube from "react-youtube";
import { FaYoutube, FaImage, FaChartBar, FaIcons } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PaymentForm from "./PaymentForm";
import ImageSlider from "./ImageSlider";
import LineChart from "./LineGraph";
import BarGraph from "./BarGraph";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const barData = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  datasets: [
    {
      label: "Sales",
      data: [12, 19, 3, 5, 2],
      backgroundColor: "#16a34a",
    },
  ],
};

const lineData = {
  labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
  datasets: [
    {
      label: "Visitors",
      data: [200, 400, 300, 500],
      fill: false,
      borderColor: "#742774",
    },
  ],
};

const lineData2 = {
  labels: ["Jan", "Feb", "Mar", "Apr"],
  datasets: [
    {
      label: "Transactions",
      data: [2000, 4000, 4500, 8000],
      fill: false,
      borderColor: "#FF5733",
    },
  ],
};

const carouselImages = [
  "https://tse4.mm.bing.net/th/id/OIP.iQT0QnZgVF47sRisU_xt9QHaDd?pid=Api&P=0&h=180",
  "https://tse3.mm.bing.net/th/id/OIP.CoQ5XwsEhzmexvfv15I1PQHaE8?pid=Api&P=0&h=180",
  "https://tse2.mm.bing.net/th/id/OIP.pcBIcP-t0p9g34g6TBLglwHaEK?pid=Api&P=0&h=180",
  "https://up.yimg.com/ib/th/id/OIP.Abykpj43pyASZoDFuN0Z-QHaFj?pid=Api&rs=1&c=1&qlt=95&w=132&h=99",
];

const iconData = [
  { icon: FaYoutube, url: "https://www.youtube.com" },
  { icon: FaImage, url: "https://unsplash.com" },
  { icon: FaChartBar, url: "https://finance.google.com" },
  { icon: FaIcons, url: "https://react-icons.github.io/react-icons" },
];

const BentoDashboard = () => {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="w-full h-screen bg-black text-white p-4 flex flex-col">
      <div className="flex-1 grid grid-cols-12 gap-4 min-h-0 overflow-hidden">
        {/* Section 1 - Left Column*/}
        <div className="col-span-3 flex flex-col gap-4 min-h-0">
          <PaymentForm />
          <div className="bg-black w-full rounded-lg p-1 grid grid-cols-2 gap-2 place-items-center">
            {/* eslint-disable-next-line no-unused-vars */}
            {iconData.map(({ icon: Icon, url }, idx) => (
              <div
                key={idx}
                onClick={() => window.open(url, "_blank")}
                className="w-full h-full bg-white rounded-lg flex p-1 items-center justify-center hover:bg-gray-100 cursor-pointer"
              >
                <Icon className="bg-green-700 text-white p-1 rounded-md w-10 h-10 hover:bg-green-500" />
              </div>
            ))}
          </div>
          <div className="bg-white rounded-lg p-2 flex-1 min-h-0">
            <LineChart data={lineData} />
          </div>
        </div>

        {/* Section 2 - Column 2 */}
        <div className="col-span-3 flex flex-col gap-4 min-h-0">
          <div
            className="bg-white rounded-lg p-2 flex flex-col"
            style={{ flex: "1 1 33%" }}
          >
            <h2 className="text-lg text-green-700 font-semibold">
              Online Banking
            </h2>
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.pcBIcP-t0p9g34g6TBLglwHaEK?pid=Api&P=0&h=180"
              alt="Bank Logo"
              className="w-full object-contain cursor-pointer"
              onClick={() =>
                window.open("https://finance.google.com", "_blank")
              }
            />
          </div>
          <div
            style={{ flex: "1 1 67%" }}
            className="overflow-hidden rounded-lg"
          >
            <YouTube
              videoId="x7uLutVRBfI"
              className="w-full h-full"
              iframeClassName="w-full h-full border-none"
              opts={{ width: "100%", height: "100%" }}
            />
          </div>
        </div>

        {/* Section 3 - Right Column*/}
        <div className="col-span-6 flex flex-col gap-4 min-h-0">
          <div className="flex gap-4 flex-1 min-h-0">
            <div className="w-1/2 bg-white rounded-lg px-4 py-2">
              <ImageSlider images={carouselImages} settings={sliderSettings} />
            </div>
            <div className="w-1/2 flex flex-col gap-1">
              <div className="bg-white rounded-lg p-1 flex flex-col justify-center h-1/2 items-center">
                <h2 className="text-lg font-semibold text-green-800">
                  Bank Logo
                </h2>
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStb8uHQdK5M-E0ZxGQw0IQr7LDYFB5Nyj4SQ&s"
                  alt="Bank Logo"
                  onClick={() =>
                    window.open("https://htmlcolorcodes.com/", "_blank")
                  }
                  className="w-full h-[70%] object-contain cursor-pointer"
                />
              </div>
              <div className="bg-white rounded-lg p-1 h-1/2 gap-1">
                <LineChart data={lineData2} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4 flex-1 min-h-0">
            <BarGraph data={barData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BentoDashboard;
