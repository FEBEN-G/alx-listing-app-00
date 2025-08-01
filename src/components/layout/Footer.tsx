// components/layout/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 p-4 mt-auto">
      <div className="container mx-auto text-center">
        &copy; {new Date().getFullYear()} ALX Listing App. All rights reserved.
      </div>
    </footer>
  );
}
