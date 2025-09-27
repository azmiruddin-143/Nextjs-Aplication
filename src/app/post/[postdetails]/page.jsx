

const page = async ({params}) => {


    const {postdetails} = ( await params)
    return (
        <div>
            <h1>Details Page number {postdetails}</h1>
        </div>
    );
};

export default page;