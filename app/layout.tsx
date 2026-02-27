import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HSRP Number Plate India | 1 Day Delivery | Tamil Nadu, Gujarat, Delhi, Mumbai & More",

  description:
    "Order HSRP Number Plates with 1 Day Delivery across India including Tamil Nadu, Gujarat, Delhi, Maharashtra, Mumbai, Chennai, Vellore, Coimbatore, Ahmedabad and more. Premium aluminium IND HSRP plates with tamper-proof locks and fast doorstep fitment.",

    keywords: [

      // PAN INDIA
      "HSRP number plate India",
      "HSRP number plate online India",
      "High security number plate India",
      "IND number plate India",
      "Car HSRP plate India",
      "Bike HSRP plate India",
      "HSRP 1 day delivery India",
      "HSRP fast delivery India",
      "HSRP doorstep fitment India",
    
      // Delhi NCR
      "HSRP number plate Delhi",
      "HSRP number plate New Delhi",
      "HSRP number plate Noida",
      "HSRP number plate Gurgaon",
      "HSRP number plate Ghaziabad",
      "HSRP number plate Faridabad",
    
      // Maharashtra
      "HSRP number plate Maharashtra",
      "HSRP number plate Mumbai",
      "HSRP number plate Pune",
      "HSRP number plate Nagpur",
      "HSRP number plate Nashik",
      "HSRP number plate Thane",
    
      // Gujarat
      "HSRP number plate Gujarat",
      "HSRP number plate Ahmedabad",
      "HSRP number plate Surat",
      "HSRP number plate Vadodara",
      "HSRP number plate Rajkot",
    
      // Tamil Nadu
      "HSRP number plate Tamil Nadu",
      "HSRP number plate Chennai",
      "HSRP number plate Coimbatore",
      "HSRP number plate Madurai",
      "HSRP number plate Trichy",
      "HSRP number plate Salem",
      "HSRP number plate Vellore",
      "HSRP number plate Tirunelveli",
    
      // Karnataka
      "HSRP number plate Karnataka",
      "HSRP number plate Bangalore",
      "HSRP number plate Mysore",
      "HSRP number plate Mangalore",
      "HSRP number plate Hubli",
    
      // Telangana
      "HSRP number plate Telangana",
      "HSRP number plate Hyderabad",
      "HSRP number plate Warangal",
    
      // Andhra Pradesh
      "HSRP number plate Andhra Pradesh",
      "HSRP number plate Vijayawada",
      "HSRP number plate Visakhapatnam",
      "HSRP number plate Tirupati",
    
      // Uttar Pradesh
      "HSRP number plate Uttar Pradesh",
      "HSRP number plate Lucknow",
      "HSRP number plate Kanpur",
      "HSRP number plate Agra",
      "HSRP number plate Varanasi",
      "HSRP number plate Prayagraj",
    
      // West Bengal
      "HSRP number plate West Bengal",
      "HSRP number plate Kolkata",
      "HSRP number plate Howrah",
      "HSRP number plate Durgapur",
    
      // Rajasthan
      "HSRP number plate Rajasthan",
      "HSRP number plate Jaipur",
      "HSRP number plate Udaipur",
      "HSRP number plate Jodhpur",
    
      // Madhya Pradesh
      "HSRP number plate Madhya Pradesh",
      "HSRP number plate Bhopal",
      "HSRP number plate Indore",
      "HSRP number plate Gwalior",
    
      // Kerala
      "HSRP number plate Kerala",
      "HSRP number plate Kochi",
      "HSRP number plate Trivandrum",
      "HSRP number plate Kozhikode",
    
      // Punjab
      "HSRP number plate Punjab",
      "HSRP number plate Chandigarh",
      "HSRP number plate Ludhiana",
      "HSRP number plate Amritsar",
    
      // Haryana
      "HSRP number plate Haryana",
      "HSRP number plate Panipat",
      "HSRP number plate Karnal",
    
      // Odisha
      "HSRP number plate Odisha",
      "HSRP number plate Bhubaneswar",
      "HSRP number plate Cuttack",
    
      // Bihar
      "HSRP number plate Bihar",
      "HSRP number plate Patna",
      "HSRP number plate Gaya",
    
      // Assam
      "HSRP number plate Assam",
      "HSRP number plate Guwahati",
    
      // Jharkhand
      "HSRP number plate Jharkhand",
      "HSRP number plate Ranchi",
    
      // Chhattisgarh
      "HSRP number plate Chhattisgarh",
      "HSRP number plate Raipur",
    
      // Uttarakhand
      "HSRP number plate Uttarakhand",
      "HSRP number plate Dehradun",
    
      // Himachal Pradesh
      "HSRP number plate Himachal Pradesh",
      "HSRP number plate Shimla",
    
      // Goa
      "HSRP number plate Goa",
      "HSRP number plate Panaji",
    
      // Jammu & Kashmir
      "HSRP number plate Jammu and Kashmir",
      "HSRP number plate Srinagar",
    
      // Union Territories
      "HSRP number plate Chandigarh",
      "HSRP number plate Puducherry",
      "HSRP number plate Andaman and Nicobar",
      "HSRP number plate Ladakh"
    ],

  authors: [
    { name: "HSRP Services India", url: "https://www.hsrpnumberplates.shop/" },
    { name: "Mohammed Salman A", url: "https://www.linkedin.com/in/mohammed--salman" },
  ],

  creator: "HSRP Number Plate India",
  publisher: "HSRP Services India",

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hsrpnumberplates.shop/",
    siteName: "HSRP Number Plate India",

    title:
      "HSRP Number Plate India | 1 Day Delivery in Tamil Nadu, Gujarat, Delhi, Mumbai",

    description:
      "Get premium aluminium IND HSRP number plates with 1 Day Delivery across India including Chennai, Vellore, Ahmedabad, Surat, Delhi, Mumbai & more. Tamper-proof security locks and quick fitment service.",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "HSRP IND Number Plate - 1 Day Delivery Across India",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@HSRP_Official",
    creator: "@MohammedSalman",
    title:
      "HSRP Number Plate India | 1 Day Delivery | Delhi, Gujarat, Tamil Nadu",
    description:
      "Order HSRP plates online with fast 1 Day Delivery in Chennai, Mumbai, Delhi, Ahmedabad & across India. Premium aluminium IND plates.",
    images: ["/og-image.jpg"],
  },

  alternates: {
    canonical: "https://www.hsrpnumberplates.shop/",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar /> 
          {children}
        <Footer /> 
      </body>
    </html>
  );
}
