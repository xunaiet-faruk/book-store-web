import { Link } from "react-router-dom";


const Book = ({book}) => {

  const { bookName, image, review, totalPages, rating, bookId, category, publisher, yearOfPublishing } =book;
    return (
      <Link to={`/bookdetails/${bookId}`}>
       
        <div className="mb-12">
          <div className="card bg-white text-black  shadow-sm border-2 ">
            <figure className="p-4 bg-gray-200 w-2/3 mt-3 rounded-2xl mx-auto ">
              <img
                src={image}
                className="h-[166px]"
                alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">
                Card Title
                <div className="badge badge-secondary">NEW</div>
              </h2>
              <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
              <div className="card-actions justify-end">
                <div className="badge badge-outline">Fashion</div>
                <div className="badge badge-outline">Products</div>
              </div>
            </div>
          </div>

        </div>
       
       </Link>
    );
};

export default Book;