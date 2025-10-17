import React, { useEffect, useState } from 'react'
import { BiMapPin, BiPhone } from 'react-icons/bi';
import { BsEye } from 'react-icons/bs';
import { IoMdMail } from 'react-icons/io';
import { AiOutlineClose } from 'react-icons/ai';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [modal, setModal] = useState(false);
  const [id, setId] = useState("");
  const [singleData, setSingleData] = useState({});
  const [loading, setLoading] = useState(false);

  const handleDetailsModal = (userId) => {
    setModal(!modal);
    setId(userId);
  }

  const fetchData = async () => {
    try {
      const response = await fetch("https://dummyjson.com/users");
      const data = await response.json();
      setUsers(data.users);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const singleFetchData = async () => {
    if (!id) return;
    
    setLoading(true);
    try {
      const response = await fetch(`https://dummyjson.com/users/${id}`);
      const data = await response.json();
      setSingleData(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      singleFetchData();
    }
  }, [id]);

  return (
    <div className="relative">
      {/* Users Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {users?.map((user) => (
          <div className="bg-white border rounded-lg p-4 shadow-md hover:shadow-lg transition" key={user.id}>
            <div className="flex gap-4">
              <img 
                src={user.image} 
                alt={user.firstName}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">
                  {user.firstName} {user.lastName}
                </h3>
                <p className="text-sm text-gray-500">{user.company.title}</p>
              </div>
            </div>
            
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <IoMdMail size={16} />
                <span className="truncate">{user.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <BiPhone size={16} />
                <span>{user.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <BiMapPin size={16} />
                <span>{user.address.city}, {user.address.state}</span>
              </div>
            </div>

            <button
              onClick={() => handleDetailsModal(user.id)}
              className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              <BsEye size={16} />
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* Modal Overlay */}
      {modal && (
        <div className="fixed inset-0  bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {loading ? (
              <div className="p-8 text-center">
                <p>Loading...</p>
              </div>
            ) : (
              <div className="p-8">
                {/* Header with Close Button */}
                <div className="flex justify-between items-center mb-6">
                  <button
                    onClick={() => setModal(false)}
                    className="text-red-600 hover:text-red-700 font-semibold flex items-center gap-2"
                  >
                    ← Back to Users
                  </button>
                  <button
                    onClick={() => setModal(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <AiOutlineClose size={24} />
                  </button>
                </div>

                {/* User Profile Header */}
                <div className="flex items-start gap-6 mb-8 pb-6 border-b">
                  <img 
                    src={singleData.image} 
                    alt={singleData.firstName}
                    className="w-32 h-32 rounded-full object-cover border-4 border-blue-100"
                  />
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">
                      {singleData.firstName} {singleData.lastName}
                    </h2>
                    <p className="text-gray-600 mb-2">@{singleData.username}</p>
                    <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                      {singleData.role}
                    </span>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Personal Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800">Personal Information</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">Age</p>
                        <p className="font-semibold">{singleData.age} years</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Gender</p>
                        <p className="font-semibold capitalize">{singleData.gender}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Birth Date</p>
                        <p className="font-semibold">{singleData.birthDate}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Blood Group</p>
                        <p className="font-semibold">{singleData.bloodGroup}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Eye Color</p>
                        <p className="font-semibold">{singleData.eyeColor}</p>
                      </div>
                      {singleData.hair && (
                        <div>
                          <p className="text-sm text-gray-500">Hair</p>
                          <p className="font-semibold">{singleData.hair.color} - {singleData.hair.type}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800">Contact Information</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="font-semibold break-all">{singleData.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Phone</p>
                        <p className="font-semibold">{singleData.phone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Address</p>
                        <p className="font-semibold">
                          {singleData?.address?.address}<br />
                          {singleData?.address?.city}, {singleData?.address?.state} {singleData?.address?.postalCode}<br />
                          {singleData?.address?.country}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Company Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800">Company Information</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">Company</p>
                        <p className="font-semibold">{singleData?.company?.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Department</p>
                        <p className="font-semibold">{singleData?.company?.department}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Title</p>
                        <p className="font-semibold">{singleData?.company?.title}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">University</p>
                        <p className="font-semibold">{singleData.university}</p>
                      </div>
                    </div>
                  </div>

                  {/* Physical Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800">Physical Information</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">Height</p>
                        <p className="font-semibold">{singleData.height} cm</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Weight</p>
                        <p className="font-semibold">{singleData.weight} kg</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">IP Address</p>
                        <p className="font-semibold">{singleData.ip}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">MAC Address</p>
                        <p className="font-semibold">{singleData.macAddress}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Users