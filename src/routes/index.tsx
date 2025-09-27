import { createFileRoute } from "@tanstack/react-router";

import { Search, User2 } from "lucide-react";
import logo from "../assets/ticksy_logo.png";
import imgUniversity from "../assets/university-students.jpg";
export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="">
      <header className="fixed top-0 p-2 w-full  backdrop-blur-2xl ">
        <nav className="flex justify-between items-center flex-row w-full px-8">
          <ul className="flex gap-6 items-center">
            <li className="">
              <img src={logo} className="w-30 h-auto overflow-hidden" alt="" />
            </li>
            <li className="text-black">Eventos</li>
            <li className="text-black">Categorias</li>
            <li className="text-black">Sobre</li>
          </ul>
          <ul className="flex gap-5 items-center">
            <li className="text-black p-2 rounded-md hover:bg-indigo-500">
              <Search color="black" />
            </li>
            <li className="text-black p-2 rounded-md hover:bg-indigo-500">
              <User2 color="black" />
            </li>
            <li className="text-black ">
              <button className="py-2 px-4 bg-indigo-500 text-white rounded-md">
                Entrar
              </button>
            </li>
          </ul>
        </nav>
      </header>
      <div className="pt-20 px-8 flex">
        <div className=" pt-10 w-full">
          <div className="w-160  ">
            <span className="text-7xl font-bold">
              Eventos que{" "}
              <span className="text-indigo-500 text-shadow-2xs text-shadow-indigo-500">
                conectam
              </span>{" "}
              Comunidades
            </span>
          </div>
          <div className="w-110 ">
            <span className="text-lg text-gray-600 mt-4 font-semibold">
              Descubra os melhores eventos, festas e experiências da sua cidade.
              Feito especialmente para a comunidade universitária.
            </span>
          </div>
          <div className="pt-5">
            <button className="bg-indigo-500 px-5 py-3 rounded-xl font-semibold text-white">
              Explorar eventos
            </button>
          </div>
        </div>
        <div className="w-full ">
          <div className="w-full h-full overflow-hidden ">
            <img
              className="w-full object-cover h-4/5  rounded-2xl object-bottom"
              src={imgUniversity}
              alt=""
            />
          </div>
        </div>
      </div>
      <div>
        <div className="w-full justify-center items-center flex  ">
          <span className="text-4xl text-center font-bold text-black">
            Eventos em <span className="text-indigo-500 ">Destaque</span>
          </span>
        </div>
        <div className="w-full justify-center items-center flex  pt-3">
          <div className="w-170 items-center flex">
            <span className="text-xl text-center text-gray-600 font-semibold">
              Os eventos mais esperados pela comunidade universitária. Não perca
              as melhores experiências da sua cidade.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
