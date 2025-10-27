
export default function PersonageForm({ verhalen = [] }) {
  return (
    <>
      <form>
        <div className='mb-3'>
          <label htmlFor='userId' className="block text-sm/6 font-medium text-gray-900">
            User id
          </label>
          <input
            id='userId'
            name='userId'
            type='number'
            className='rounded bg-white p-1 text-gray-900 placeholder:text-gray-400 outline-1 outline-gray-300
          focus:outline-blue-600 w-full'
            placeholder='userid'
            required
          />
        </div>
        <div className='mb-3'>
          <label htmlFor='firstName' className="block text-sm/6 font-medium text-gray-900">
            Voornaam
          </label>
          <input
            id='firstName'
            name='firstName'
            type='text'
            className='rounded bg-white p-1 text-gray-900 placeholder:text-gray-400 outline-1 outline-gray-300
          focus:outline-blue-600 w-full'
            placeholder='voornaam'
          />
        </div>
        <div className='mb-3'>
          <label htmlFor='lastName' className="block text-sm/6 font-medium text-gray-900">
            Achternaam
          </label>
          <input
            id='lastName'
            name='lastName'
            type='text'
            className='rounded bg-white p-1 text-gray-900 placeholder:text-gray-400 outline-1 outline-gray-300
          focus:outline-blue-600 w-full'
            placeholder='achternaam'
          />
        </div>

        <div className='mb-3'>
          <label htmlFor='foto' className="block text-sm/6 font-medium text-gray-900">
            Foto
          </label>
          <input
            id='foto'
            name='foto'
            type='file'
            className='rounded bg-white p-1 text-gray-900 placeholder:text-gray-400 outline-1 outline-gray-300
          focus:outline-blue-600 w-full'
          />
        </div>

        <div className='mb-3'>
          <label htmlFor='bio' className="block text-sm/6 font-medium text-gray-900">
            Bio
          </label>
          <input
            id='bio'
            name='bio'
            type='text'
            className='rounded bg-white p-1 text-gray-900 placeholder:text-gray-400 outline-1 outline-gray-300
          focus:outline-blue-600 w-full'
            placeholder='bio'
          />
        </div>

        <div className='mb-3'>
          <label htmlFor='verhalen' className="block text-sm/6 font-medium text-gray-900">
            Verhaal
          </label>
          <select id='verhaalId' name='verhaalId' className="w-full appearance-none
           rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900
           outline-1 -outline-offset-1 outline-gray-300 focus:outline-2
           focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
          >
            <option value='' disabled>
              -- Select a place --
            </option>
            {verhalen.map(({ id, titel }) => (
              <option key={id} value={id}>
                {titel}
              </option>
            ))}
          </select>
        </div>

        <div className='flex justify-end'>
          <button type='submit' className='py-2 px-2.5 rounded-md text-white bg-blue-600'>
            Add personage
          </button>
        </div>
      </form>
    </>
  );
}

// upload image via muller
