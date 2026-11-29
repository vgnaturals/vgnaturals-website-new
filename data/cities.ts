export type City = {slug:string;name:string;state:string;pin:string;place:string};
// Reference locality PINs, not verified courier coverage or business addresses.
export const cities:City[] = [
  {
    "slug": "gurgaon",
    "name": "Gurgaon (Gurugram)",
    "state": "Haryana",
    "pin": "122001",
    "place": "Sadar Bazar"
  },
  {
    "slug": "new-delhi",
    "name": "New Delhi",
    "state": "Delhi",
    "pin": "110001",
    "place": "Connaught Place"
  },
  {
    "slug": "noida",
    "name": "Noida",
    "state": "Uttar Pradesh",
    "pin": "201301",
    "place": "Sector 27"
  },
  {
    "slug": "ghaziabad",
    "name": "Ghaziabad",
    "state": "Uttar Pradesh",
    "pin": "201001",
    "place": "Navyug Market"
  },
  {
    "slug": "faridabad",
    "name": "Faridabad",
    "state": "Haryana",
    "pin": "121002",
    "place": "Sector 16A"
  },
  {
    "slug": "jaipur",
    "name": "Jaipur",
    "state": "Rajasthan",
    "pin": "302001",
    "place": "Jaipur GPO, M. I. Road"
  },
  {
    "slug": "lucknow",
    "name": "Lucknow",
    "state": "Uttar Pradesh",
    "pin": "226001",
    "place": "Hazratganj"
  },
  {
    "slug": "kanpur",
    "name": "Kanpur",
    "state": "Uttar Pradesh",
    "pin": "208001",
    "place": "Civil Lines, The Mall"
  },
  {
    "slug": "ahmedabad",
    "name": "Ahmedabad",
    "state": "Gujarat",
    "pin": "380001",
    "place": "GPO, Mirzapur"
  },
  {
    "slug": "surat",
    "name": "Surat",
    "state": "Gujarat",
    "pin": "395003",
    "place": "Surat Head Post Office"
  },
  {
    "slug": "mumbai",
    "name": "Mumbai",
    "state": "Maharashtra",
    "pin": "400001",
    "place": "Mumbai GPO, Fort"
  },
  {
    "slug": "pune",
    "name": "Pune",
    "state": "Maharashtra",
    "pin": "411001",
    "place": "Pune Head Post Office"
  },
  {
    "slug": "indore",
    "name": "Indore",
    "state": "Madhya Pradesh",
    "pin": "452001",
    "place": "Indore GPO"
  },
  {
    "slug": "bhopal",
    "name": "Bhopal",
    "state": "Madhya Pradesh",
    "pin": "462001",
    "place": "Bhopal GPO, Royal Market"
  },
  {
    "slug": "hyderabad",
    "name": "Hyderabad",
    "state": "Telangana",
    "pin": "500001",
    "place": "Abids"
  },
  {
    "slug": "bengaluru",
    "name": "Bengaluru",
    "state": "Karnataka",
    "pin": "560001",
    "place": "Bengaluru GPO"
  },
  {
    "slug": "chennai",
    "name": "Chennai",
    "state": "Tamil Nadu",
    "pin": "600001",
    "place": "Chennai GPO"
  },
  {
    "slug": "kolkata",
    "name": "Kolkata",
    "state": "West Bengal",
    "pin": "700001",
    "place": "Kolkata GPO"
  },
  {
    "slug": "chandigarh",
    "name": "Chandigarh",
    "state": "Chandigarh",
    "pin": "160017",
    "place": "Sector 17"
  },
  {
    "slug": "ludhiana",
    "name": "Ludhiana",
    "state": "Punjab",
    "pin": "141001",
    "place": "Bharat Nagar Chowk"
  }
];
export const getCity=(slug:string)=>cities.find(c=>c.slug===slug);
export const cityPath=(city:City,product?:string)=>'/india/'+city.slug+(product?'/'+product:'');
export const pinMap=(city:City)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(city.place+' '+city.name+' '+city.state+' '+city.pin+' India');
export const quotePath=(city:City,product?:string)=>'/bulk-supply?'+new URLSearchParams({city:city.slug,...(product?{product}: {})}).toString();
