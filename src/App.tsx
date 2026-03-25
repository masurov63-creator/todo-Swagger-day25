import React, { useEffect, useState } from 'react'
import { useTodo } from './store/todo'
import { Button, Modal } from 'antd';
import { useForm } from "react-hook-form";

let apiImg = "http://37.27.29.18:8001/images"

function App() {
  const [idxImg, setIdxImage] = useState<number | null>(null)
  const [idxUser, setIdxUser] = useState<number | null>(null) // барои Add/Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpenImage, setIsModalOpenImage] = useState(false);
  const [isModalOpenInfo, setIsModalOpenInfo] = useState(false);

  const { users, getData, deletUser, addUser, editUser, deletImage, addImag, infoUser, getInfo } = useTodo()

  useEffect(() => {
    getData()
  }, [getData])

  const { register, handleSubmit, reset, setValue } = useForm()

  const onSubmit = (data: any) => {
    if (idxUser === null) {
      const form = new FormData()
      form.append("Name", data.name)
      form.append("Description", data.description)
      for (let i = 0; i < data.file.length; i++) {
        form.append("Images", data.file[i])
      }
      addUser(form)
    } else {
      editUser({
        id: idxUser,
        name: data.name,
        description: data.description
      })
    }

    reset()
    setIdxUser(null)
    setIsModalOpen(false)
  }

  const addNewImage = (data: any) => {
    if (idxImg === null) return
    let form = new FormData()
    for (let i = 0; i < data.img.length; i++) {
      form.append("Images", data.img[i])
    }
    addImag(idxImg, form)
    reset()
    setIdxImage(null)
    setIsModalOpenImage(false)
  }

  const handleEdit = (user: any) => {
    setIdxUser(user.id)
    setValue("name", user.name)
    setValue("description", user.description)
    setIsModalOpen(true)
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 py-10">
        <div className="w-[95%] max-w-[1300px] mx-auto">

          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">👥 Users</h1>
            <Button
              type="primary"
              size="large"
              onClick={() => {
                reset()
                setIdxUser(null)
                setIsModalOpen(true)
              }}
            >
              Add User
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {users.map((user: any) => (
              <div key={user.id} className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition duration-300">

                <div className="mb-3">
                  <p className="text-gray-800 font-semibold"><b>👤 : </b>{user.name}</p>
                  <p className="text-sm text-gray-500"><b>🆔  : </b> {user.id}</p>
                </div>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  <b>DESCRIPTION :</b> {user.description}
                </p>

                <span
                  className={`text-xs px-3 py-1 rounded-full ${user.isCompleted
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-500"
                    }`}
                >
                  {user.isCompleted ? "Active" : "Inactive"}
                </span>

                <div className="mt-4 flex gap-3">
                  <Button danger onClick={() => deletUser(user.id)}>Delete</Button>
                  <Button onClick={() => handleEdit(user)}> Edit</Button>
                  <Button onClick={() => { setIsModalOpenInfo(true), getInfo(user.id) }}> Info</Button>

                </div>

                <div className="flex flex-wrap gap-2 mt-4 border-t pt-3">
                  {user.images?.map((img: any) => (
                    <div key={img.id}>
                      <img
                        src={`${apiImg}/${img.imageName}`}
                        alt="img"
                        className="w-[70px] h-[70px] object-cover rounded-lg border hover:scale-105 transition"
                      />
                      <Button className='mt-2' onClick={() => deletImage(img.id)}>Delet Image</Button>
                    </div>
                  ))}
                  <Button className='mt-2' onClick={() => {
                    setIdxImage(user.id)
                    setIsModalOpenImage(true)
                  }}>Add Image</Button>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal
        title={idxUser === null ? "Add User" : "Edit User"}
        open={isModalOpen}
        onCancel={() => { reset(); setIsModalOpen(false); setIdxUser(null) }}
        footer={null}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
          <input type="text" className="w-full h-[40px] border rounded px-2" {...register("name")} placeholder="Name" />
          <input type="text" className="w-full h-[40px] border rounded px-2" {...register("description")} placeholder="Description" />
          <input type="file" multiple {...register("file")} />
          <button type="submit" className="w-full h-[40px] bg-blue-400 text-white rounded mt-2">Save</button>
        </form>
      </Modal>

      <Modal
        title="Add New Image"
        open={isModalOpenImage}
        footer={null}
        onCancel={() => { reset(); setIsModalOpenImage(false); setIdxImage(null) }}
      >
        <form onSubmit={handleSubmit(addNewImage)}>
          <input type="file" multiple {...register("img")} />
          <button type="submit" className="w-full h-[40px] bg-amber-100 rounded mt-2">Save</button>
        </form>
      </Modal>

      <Modal
        title="Info"
        open={isModalOpenInfo}
        footer={null}
        onCancel={() => setIsModalOpenInfo(false)}
      >
        {
          infoUser && (
            <div className='text-center'>

              <div className='flex flex-wrap gap-[10px] justify-center'>
                {
                  infoUser.images?.map((img) => (
                    <img
                      key={img.id}
                      src={`${apiImg}/${img.imageName}`}
                      className='w-[120px] h-[120px] rounded'
                    />
                  ))
                }
              </div>

              <h1 className='text-[22px] mt-[10px] font-bold'>
                {infoUser.name}
              </h1>
              <p>{infoUser.description}</p>
              {infoUser.isCompleted && (
                <p className='text-[green]'>Active</p>
              )
              }
              {!infoUser.isCompleted && (
                <p className='text-[red]'>Inactive</p>
              )
              }
            </div>
          )
        }


      </Modal>
    </>
  )
}

export default App