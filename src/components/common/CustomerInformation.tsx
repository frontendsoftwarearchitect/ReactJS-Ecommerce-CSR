import { LuBaggageClaim } from "react-icons/lu";
import { Ri24HoursLine } from "react-icons/ri";
import { TbTruckDelivery } from "react-icons/tb";

// 1. Capitalise component wrappers to follow React conventions
const freeShipping = () => <TbTruckDelivery />;
const support247 = () => <Ri24HoursLine />;
const easyReturn = () => <LuBaggageClaim />;

// 2. Map the keys to the capitalised components
const IconMap: Record<string, React.ComponentType> = {
  freeShipping: freeShipping,
  support247: support247,
  easyReturn: easyReturn,
};

const InformationItems = [
  {
    id: 1,
    title: "Free Shipping",
    description: "Free shipping on all US orders or orders above $100",
    iconKey: "freeShipping",
  },
  {
    id: 2,
    title: "Support 24/7",
    description: "Contact us 24 hours a day 7 days a week",
    iconKey: "support247",
  },
  {
    id: 3,
    title: "30 Days Return",
    description: "Simply return it within 30 days for an exchange.",
    iconKey: "easyReturn",
  },
];

export const CustomerInformation = () => {
  return (
    <section className="informationWrap">
      <div className="container">
        <div className="row">
          <ul>
            {InformationItems.map((item) => {
              // 3. React recognizes this as a valid component because it is capitalized
              const TargetIcon = IconMap[item.iconKey];

              return (
                <li key={item.id}>
                  {TargetIcon && (
                    <div className="targetIcon">
                      <TargetIcon />
                    </div>
                  )}
                  <div className="targetInfo">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
