export const Form = () => {
  return (
    <div className="bg-white rounded-3xl p-8 w-full max-w-lg mx-auto">
      <h1 className="text-5xl font-semibold">Bienvenido</h1>
      <p className="font-medium text-lg text-gray-500 mt-4">
        Bienvenido de vuelta porfavor ingrese sus Datos
      </p>

      <div className="mt-8">
        <label className="text-lg font-medium">Email</label>
        <input
          className="w-full border-2 border-gray-100 rounded-xl p-4 mt-1 bg-transparent"
          placeholder="Ingrese su Email"
        />
      </div>

      <div className="mt-8">
        <label className="text-lg font-medium">password</label>
        <input
          type="password"
          className="w-full border-2 border-gray-100 rounded-xl p-4 mt-1 bg-transparent"
          placeholder="Ingrese su Password"
        />
      </div>

      <div>
        <div className="mt-8 flex justify-between items-center">
          <input type="checkbox" id="remenber" />
          <label className="ml-2 font-medium text-base" htmlFor="remenber">
            recordar clave por 30 dias
          </label>
          <div>
            <button className="font-medium text-base text-violet-500">
              Olvidaste tu clave?
            </button>
          </div>
        </div>
        <div className="m-8 flex flex-col gap-y-4">
          <button className="active:scale-[.98] hover:scale-[1.01] transition-all py-3 rounded-xl bg-violet-500 border border-black-200 text-white text-lg font-semibold">
            Sign in
          </button>
          <button
            type="button"
            aria-label="Sign in with Google"
            className="active:scale-[.98] hover:scale-[1.01] transition-all py-3 rounded-xl bg-white border border-black-200 text-gray-700 text-lg font-semibold flex items-center justify-center gap-3"
          >
            <span className="w-6 h-6">
              <svg
                viewBox="0 0 533.5 544.3"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                aria-hidden="true"
              >
                <path
                  fill="#4285f4"
                  d="M533.5 278.4c0-17.4-1.5-34.1-4.3-50.4H272.1v95.4h147.1c-6.3 34-25.8 62.8-55.1 82v68.2h88.9c52-48 81.4-118.5 81.4-195.2z"
                />
                <path
                  fill="#34a853"
                  d="M272.1 544.3c74 0 135.9-24.5 181.2-66.9l-88.9-68.2c-24.7 16.6-56.4 26.4-92.3 26.4-70.9 0-131-47.8-152.2-112.1H28.6v70.4C73.9 487.8 166.1 544.3 272.1 544.3z"
                />
                <path
                  fill="#fbbc04"
                  d="M119.9 327.5c-11.9-35.4-11.9-73.6 0-109.1V147.9H28.6c-39.2 76.9-39.2 168.6 0 245.5l91.3-65.9z"
                />
                <path
                  fill="#ea4335"
                  d="M272.1 107.7c39.8-.6 77.8 14.6 106.8 41l80.1-80.1C405.6 24.1 344 0 272.1 0 166.1 0 73.9 56.5 28.6 147.9l91.3 70.5c21.2-64.3 81.3-112.1 152.2-112.1z"
                />
              </svg>
            </span>
            Sign in with Google
          </button>
        </div>
      </div>
    </div>
  );
};
