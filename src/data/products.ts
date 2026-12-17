import type { Language } from "./i18n";

export type ModuleId = "bus-devices" | "robot-modules" | "robot-systems" | "lygion-open";

export type LocalizedText = Record<Language, string>;

export type Product = {
  slug: string;
  languages?: Language[];
  module: ModuleId;
  status: "concept" | "prototype" | "available" | "open";
  image: string;
  detailPath?: string | LocalizedText;
  name: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  highlights: Record<Language, string[]>;
  specs: Record<Language, { label: string; value: string }[]>;
  links?: {
    docs?: string;
    github?: string;
    contact?: string;
  };
};

export const modules: {
  id: ModuleId;
  accent: "cyan" | "amber" | "green" | "violet";
  navKey: "busDevices" | "robotModules" | "robotSystems" | "lygionOpen";
  name: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
}[] = [
  {
    id: "bus-devices",
    accent: "cyan",
    navKey: "busDevices",
    name: { zh: "总线设备", en: "Bus Devices" },
    summary: {
      zh: "面向机器人控制、采集与互联的可靠底层设备。",
      en: "Reliable low-level devices for robot control, sensing, and connectivity."
    },
    description: {
      zh: "总线设备负责把执行器、传感器、控制器和上位机连接成稳定的数据通路，简化机器人系统复杂度，提升开发和运行效率。",
      en: "Bus devices connect actuators, sensors, controllers, and host systems into a reliable data path for simpler robot system integration and faster development."
    }
  },
  {
    id: "robot-modules",
    accent: "amber",
    navKey: "robotModules",
    name: { zh: "机器人模组", en: "Robot Modules" },
    summary: {
      zh: "可复用的执行、感知与计算单元，降低机器人设计门槛，提升使用效率。",
      en: "Reusable actuation, perception, and compute units for simpler robot design and faster deployment."
    },
    description: {
      zh: "机器人模组把复杂能力打包成独立单元，降低整机开发中的机械、电气、控制和软件集成成本。",
      en: "Robot modules package complex capabilities into reusable units, reducing mechanical, electrical, control, and software integration effort."
    }
  },
  {
    id: "robot-systems",
    accent: "green",
    navKey: "robotSystems",
    name: { zh: "机器人整机", en: "Robot Systems" },
    summary: {
      zh: "围绕真实场景构建的完整机器人平台与解决方案。",
      en: "Complete robot platforms and solutions built around real operating scenarios."
    },
    description: {
      zh: "机器人整机面向场景验证和应用落地，整合移动、操作、感知、导航和任务系统。",
      en: "Robot systems integrate mobility, manipulation, perception, navigation, and task workflows for real-world validation."
    }
  },
  {
    id: "lygion-open",
    accent: "violet",
    navKey: "lygionOpen",
    name: { zh: "灵影开源", en: "Lygion Open" },
    summary: {
      zh: "开放硬件、软件工具链与参考设计，连接开发者生态。",
      en: "Open hardware, software toolchains, and reference designs for developers."
    },
    description: {
      zh: "公开资料、参考设计、示例代码和开发文档，让开发者可以更快理解与复用。",
      en: "Public resources, reference designs, sample code, and documentation for developers."
    }
  }
];

type OpenProjectConfig = {
  slug: string;
  folder: string;
  image: string;
  name: LocalizedText;
};

function createOpenProject({ slug, folder, image, name }: OpenProjectConfig): Product {
  return {
    slug,
    module: "lygion-open",
    status: "open",
    image: `/product-pages/OpenLygion/${image}`,
    detailPath: {
      zh: `/product-pages/OpenLygion/${folder}/index.html`,
      en: `/product-pages/OpenLygion/${folder}/en/index.html`
    },
    name,
    summary: {
      zh: "开源项目，相关资料可在灵影 Wiki 下载中心查看。",
      en: "An open-source project with resources available from the LYGION Wiki downloads page."
    },
    description: {
      zh: "本项目为开源项目。",
      en: "This is an open-source project."
    },
    highlights: {
      zh: ["开源"],
      en: ["Open source"]
    },
    specs: {
      zh: [{ label: "状态", value: "开源" }],
      en: [{ label: "Status", value: "Open source" }]
    }
  };
}

export const products: Product[] = [
  {
    slug: "robocore-s3",
    languages: ["zh", "en"],
    module: "bus-devices",
    status: "available",
    image: "/product-pages/RoboCore-S3/assets/hero-board-antenna.webp",
    detailPath: { zh: "/product-pages/RoboCore-S3/index.html", en: "/product-pages/RoboCore-S3/en/index.html" },
    name: { zh: "RoboCore S3 通用机器人主控板", en: "RoboCore S3 Robot Controller" },
    summary: { zh: "面向各类机器人的 ESP32-S3 主控板，集成总线接口、Wi-Fi、六轴 IMU 与开源 Web 应用。", en: "An ESP32-S3 robot controller with device buses, Wi-Fi, a six-axis IMU and an open-source Web app." },
    description: { zh: "基于 ESP32-S3 的通用机器人主控板，可独立运行控制程序，也可作为上位机的下位机；提供 Web 应用、JSON 通信和开源单元例程。", en: "Run standalone robot control code or connect a host computer. RoboCore S3 combines a built-in Web interface, JSON communication and open-source examples in a compact ESP32-S3 board." },
    highlights: { zh: ["网页设备调试", "JSON 上位机通信", "板载六轴 IMU"], en: ["Browser-based device control", "JSON host communication", "Onboard six-axis IMU"] },
    specs: {
      zh: [{ label: "输入", value: "5–48V，设备总线动力电压随输入" }, { label: "尺寸", value: "47 × 52 mm" }, { label: "主控", value: "ESP32-S3" }],
      en: [{ label: "Input", value: "5–48V; powered bus ports follow the input voltage" }, { label: "Dimensions", value: "47 × 52 mm" }, { label: "Processor", value: "ESP32-S3" }]
    },
    links: { docs: "https://wiki.lygion.ai/reference/bus-devices/robocore-s3/", github: "https://github.com/LygionOrganization/robocore_s3" }
  },
  {
    slug: "dw69-drive-wheel-module",
    module: "robot-modules",
    status: "available",
    image: "/product-pages/DW69/assets/hero.webp",
    detailPath: {
      zh: "/product-pages/DW69/index.html",
      en: "/product-pages/DW69/en/index.html"
    },
    name: { zh: "DW69 机器人底盘驱动轮模组", en: "DW69 Robot Chassis Stepper Drive Wheel Module" },
    summary: {
      zh: "69mm 驱动轮、减速步进电机、安装结构与 TTL 控制接口整合为一个底盘驱动单元。",
      en: "A 69mm drive wheel module combining a geared stepper motor, load-bearing wheel structure, flexible mounting, and TTL bus control."
    },
    description: {
      zh: "轮内法兰轴承承担车体载荷，侧面 M6 与正面 M4 安装位可用于钣金或铝型材底盘；提供两轮平衡、钣金四驱和铝型材四驱 STEP 参考设计。",
      en: "An in-wheel flange bearing carries chassis load, while side M6 and front M4 mounting points support sheet-metal and aluminum-profile chassis. Three open STEP chassis references are available."
    },
    highlights: {
      zh: ["69mm 减速步进驱动轮", "轮内轴承承重", "三种开源底盘模型"],
      en: ["69mm geared stepper drive wheel", "In-wheel bearing load support", "Three open chassis models"]
    },
    specs: {
      zh: [
        { label: "定位", value: "底盘驱动轮模组" },
        { label: "轮径", value: "69mm" },
        { label: "推荐载重", value: "单模组约 12kg" }
      ],
      en: [
        { label: "Role", value: "Chassis drive wheel module" },
        { label: "Wheel", value: "69mm" },
        { label: "Recommended load", value: "Approx. 12kg per module" }
      ]
    }
  },
  {
    slug: "4240by-g5-2",
    module: "robot-modules",
    status: "available",
    image: "/product-pages/4240BY-G5.2/assets/hero.webp",
    detailPath: {
      zh: "/product-pages/4240BY-G5.2/index.html",
      en: "/product-pages/4240BY-G5.2/en/index.html"
    },
    name: { zh: "4240BY-G5.2 42 步进行星减速电机", en: "4240BY-G5.2 42-Size Planetary Geared Stepper Motor" },
    summary: {
      zh: "42 步进电机与 5.182:1 行星减速器一体化，适合关节、底盘、滑台和转台等小型运动机构。",
      en: "A 42-size stepper motor with an integrated 5.182:1 planetary gearbox for joints, mobile bases, linear stages, lead screws, and rotary platforms."
    },
    description: {
      zh: "把 42 步进电机和行星减速器做成一体，兼顾紧凑体积、静态输出扭矩和低速控制特性。",
      en: "An integrated motor-and-gearbox assembly for applications that need more output torque, with standard mounting and optional TTL bus drive integration."
    },
    highlights: {
      zh: ["42 步进电机减速一体", "5.182:1 行星减速", "适合关节、底盘与滑台"],
      en: ["Integrated motor and gearbox", "5.182:1 planetary reduction", "Optional LYGION TTL bus driver"]
    },
    specs: {
      zh: [
        { label: "定位", value: "步进减速电机" },
        { label: "减速比", value: "5.182:1" },
        { label: "输出静力矩", value: "约 14kg·cm" }
      ],
      en: [
        { label: "Role", value: "Geared stepper motor" },
        { label: "Gear ratio", value: "5.182:1" },
        { label: "Output holding torque", value: "Approx. 14kg·cm" }
      ]
    }
  },
  {
    slug: "dm42-g7220-e02",
    module: "robot-modules",
    status: "available",
    image: "/product-pages/DM42-G7220-E02/assets/hero.webp",
    detailPath: {
      zh: "/product-pages/DM42-G7220-E02/index.html",
      en: "/product-pages/DM42-G7220-E02/en/index.html"
    },
    name: { zh: "DM42-G7220-E02 总线步进关节执行器", en: "DM42-G7220-E02 Bus Stepper Joint Actuator" },
    summary: {
      zh: "集成减速步进电机、同步带二级减速、输出端绝对值编码器与 TTL 总线控制的关节执行器。",
      en: "A TTL bus joint actuator combining geared stepper drive, belt reduction, and output-side absolute feedback."
    },
    description: {
      zh: "面向机器人关节、摆臂和转台，把机械输出、角度反馈和总线接入整理成一套工程可用方案。",
      en: "Built for robot joints, swing arms, and rotary stages with integrated mechanical output, angle feedback, and bus control."
    },
    highlights: {
      zh: ["输出端绝对值反馈", "同步带二级减速", "TTL 总线接入"],
      en: ["Output-side absolute feedback", "Secondary belt reduction", "TTL bus integration"]
    },
    specs: {
      zh: [
        { label: "定位", value: "关节执行器" },
        { label: "反馈", value: "12bit 绝对值磁编码器" },
        { label: "详情页", value: "静态资料包 HTML" }
      ],
      en: [
        { label: "Role", value: "Joint actuator" },
        { label: "Feedback", value: "12-bit absolute magnetic encoder" },
        { label: "Detail page", value: "Static HTML package" }
      ]
    }
  },
  {
    slug: "sp3m72-e02",
    module: "robot-modules",
    status: "available",
    image: "/product-pages/SP3M72-E02/assets/hero.webp",
    detailPath: {
      zh: "/product-pages/SP3M72-E02/index.html",
      en: "/product-pages/SP3M72-E02/en/index.html"
    },
    name: { zh: "SP3M72-E02 绝对磁编码器同步轮", en: "SP3M72-E02 Absolute Encoder Pulley" },
    summary: {
      zh: "HTD 3M 72T 同步轮、法兰轴承、固定座与 12bit 绝对磁编码器一体化。",
      en: "An HTD 3M 72T pulley integrating bearings, mount, and a 12-bit absolute magnetic encoder."
    },
    description: {
      zh: "适合安装在机械臂关节、同步带减速组或舵轮转向输出端，直接读取输出端角度和速度。",
      en: "Designed for arm joints, belt reduction stages, and swerve steering outputs where direct output angle feedback matters."
    },
    highlights: {
      zh: ["输出端角度检测", "单圈绝对位置", "同步轮与编码器一体化"],
      en: ["Output-side angle sensing", "Single-turn absolute position", "Integrated pulley and encoder"]
    },
    specs: {
      zh: [
        { label: "定位", value: "反馈同步轮" },
        { label: "分辨率", value: "12bit / 4096 位置" },
        { label: "齿形", value: "HTD 3M 72T" }
      ],
      en: [
        { label: "Role", value: "Feedback pulley" },
        { label: "Resolution", value: "12-bit / 4096 positions" },
        { label: "Profile", value: "HTD 3M 72T" }
      ]
    }
  },
  {
    slug: "sw69-ttl",
    module: "robot-modules",
    status: "available",
    image: "/product-pages/SW69-TTL/assets/hero.webp",
    detailPath: {
      zh: "/product-pages/SW69-TTL/index.html",
      en: "/product-pages/SW69-TTL/en/index.html"
    },
    name: { zh: "SW69-TTL 全向移动底盘舵轮模组", en: "SW69-TTL Swerve Drive Module" },
    summary: {
      zh: "一根 TTL 总线控制行走和转向，输出端编码器反馈轮向，提供 Python 与 ESP32 单轮例程。",
      en: "Steer and drive over one TTL bus, read output-shaft angle feedback, and start with Python or ESP32 examples."
    },
    description: {
      zh: "多个模组配合底盘运动算法，可实现前后、左右、斜向移动和原地旋转。",
      en: "Works with chassis motion algorithms to support forward, lateral, diagonal, and in-place rotation movement."
    },
    highlights: {
      zh: ["一根 TTL 总线", "输出端绝对角度反馈", "Python / ESP32 例程", "配套驱动板与线材"],
      en: ["One TTL bus", "Output-shaft absolute angle feedback", "Python / ESP32 examples", "Drivers and cables included"]
    },
    specs: {
      zh: [
        { label: "定位", value: "底盘舵轮模组" },
        { label: "控制", value: "TTL 总线" },
        { label: "开发", value: "Python / ESP32 单轮例程" }
      ],
      en: [
        { label: "Role", value: "Swerve drive module" },
        { label: "Control", value: "TTL bus" },
        { label: "Development", value: "Python / ESP32 single-module examples" }
      ]
    }
  },
  {
    slug: "ttl-adapter-a",
    module: "bus-devices",
    status: "available",
    image: "/product-pages/TTL-Adapter-A/assets/hero-2.webp",
    detailPath: {
      zh: "/product-pages/TTL-Adapter-A/index.html",
      en: "/product-pages/TTL-Adapter-A/en/index.html"
    },
    name: { zh: "TTL Adapter (A) 总线设备驱动板", en: "TTL Adapter (A) Bus Devices Adapter" },
    summary: {
      zh: "方便让各类主流控制器接入各类机器人总线设备的紧凑型 TTL 总线适配器，简化机器人系统复杂度，提升开发和运行效率。",
      en: "A compact TTL bus adapter for connecting various controllers to robot bus devices with simpler integration and faster development."
    },
    description: {
      zh: "面向机器人原型、嵌入式控制和多舵机系统集成，兼顾调试、通信、供电和系统扩展。",
      en: "Made for robot prototyping, embedded control, and multi-servo integration across debugging, communication, and power."
    },
    highlights: {
      zh: ["USB / UART / TTL 三种接入", "最高 3 Mbps 总线通信", "适合多舵机系统"],
      en: ["USB / UART / TTL access", "Up to 3 Mbps bus communication", "For multi-servo systems"]
    },
    specs: {
      zh: [
        { label: "定位", value: "TTL 总线通信模块" },
        { label: "接口", value: "USB Type-C / UART / 单线 TTL" },
        { label: "详情页", value: "静态资料包 HTML" }
      ],
      en: [
        { label: "Role", value: "TTL bus communication module" },
        { label: "I/O", value: "USB Type-C / UART / single-wire TTL" },
        { label: "Detail page", value: "Static HTML package" }
      ]
    }
  },
  {
    slug: "ttl-node-a",
    module: "bus-devices",
    status: "available",
    image: "/product-pages/TTL-Node-A/assets/hero.webp",
    detailPath: {
      zh: "/product-pages/TTL-Node-A/index.html",
      en: "/product-pages/TTL-Node-A/en/index.html"
    },
    name: { zh: "TTL Node (A) 多功能总线节点板", en: "TTL Node (A) Multifunction Bus Node" },
    summary: {
      zh: "集成 USB 调参、航模遥控器 S.BUS 信号输入、双路 PWM 可调电源输出、RGB 状态灯和 TTL 总线扩展。",
      en: "A multifunction node with USB setup, RC controller S.BUS input, dual PWM power outputs, RGB status, and TTL bus expansion."
    },
    description: {
      zh: "适合给总线舵机、机械臂末端、移动机器人和自定义节点做统一接入。",
      en: "Useful as a unified endpoint or expansion node for servos, robot arms, mobile robots, and custom devices."
    },
    highlights: {
      zh: ["S.BUS 遥控输入", "双路 PWM 可调输出", "USB Type-C 调参"],
      en: ["S.BUS receiver input", "Dual PWM adjustable outputs", "USB Type-C configuration"]
    },
    specs: {
      zh: [
        { label: "定位", value: "多功能总线节点" },
        { label: "功能", value: "通信 / 遥控输入 / 供电输出" },
        { label: "详情页", value: "静态资料包 HTML" }
      ],
      en: [
        { label: "Role", value: "Multifunction bus node" },
        { label: "Capability", value: "Communication / RC input / power output" },
        { label: "Detail page", value: "Static HTML package" }
      ]
    }
  },
  {
    slug: "ttl-stepper-driver-a",
    module: "bus-devices",
    status: "available",
    image: "/product-pages/TTL-Stepper-Driver-A/assets/hero-2.webp",
    detailPath: {
      zh: "/product-pages/TTL-Stepper-Driver-A/index.html",
      en: "/product-pages/TTL-Stepper-Driver-A/en/index.html"
    },
    name: { zh: "TTL Stepper Driver (A) 步进电机总线驱动板", en: "TTL Stepper Driver (A)" },
    summary: {
      zh: "每个双极步进电机接一块驱动板，通过一条 TTL 总线就能同时控制多个电机。",
      en: "Connect one board per bipolar stepper motor and control multiple motors over a single TTL bus."
    },
    description: {
      zh: "主控按 ID 发送指令，驱动板负责输出脉冲和控制加减速。可用于丝杆定位、分度盘转位和移动底盘的定距行驶与定角转向。",
      en: "The controller addresses each board by ID. The board generates pulses and handles acceleration for lead screws, indexing tables and mobile robots."
    },
    highlights: {
      zh: ["多个电机共用一条总线", "四种运行模式", "步进模式单次最多 32,768 步"],
      en: ["Multiple motors on one bus", "Four operating modes", "Up to 32,768 steps per move in step mode"]
    },
    specs: {
      zh: [
        { label: "适用电机", value: "双极步进电机" },
        { label: "运行模式", value: "位置 / 速度 / 从动同步 / 步进" },
        { label: "最大相电流", value: "1.5 A" }
      ],
      en: [
        { label: "Motor type", value: "Bipolar stepper motor" },
        { label: "Operating modes", value: "Position / Speed / EDS follower / Step" },
        { label: "Max. phase current", value: "1.5 A" }
      ]
    }
  },
  {
    slug: "ttl-6dof-imu",
    languages: ["zh", "en"],
    module: "bus-devices",
    status: "prototype",
    image: "/product-pages/TTL-6DOF-IMU/assets/cover.webp",
    detailPath: { zh: "/product-pages/TTL-6DOF-IMU/index.html", en: "/product-pages/TTL-6DOF-IMU/en/index.html" },
    name: { zh: "TTL 6DOF IMU 六轴惯性测量单元", en: "TTL 6DOF IMU" },
    summary: {
      zh: "14 × 14 mm，裸板仅 0.7 g。支持与飞特 HD、STS、HLS 系列 TTL 舵机同步读，适用于 Microduck 和舵机云台。",
      en: "A 14 × 14 mm, 0.7 g IMU for Microduck builds and servo gimbals. Supports Sync Read with Feetech HD, STS and HLS series TTL servos."
    },
    description: {
      zh: "可与飞特 STS、HLS、HD 系列 TTL 总线舵机及灵影 TTL 设备共线，一条总线可接入多块 IMU。",
      en: "Connect multiple IMUs to the same bus as Feetech STS, HLS and HD series TTL servos and LYGION TTL devices."
    },
    highlights: {
      zh: ["复用舵机总线", "HD1910 同步读", "多块 IMU 共线"],
      en: ["Shared servo bus", "HD1910 Sync Read", "Multiple IMUs per bus"]
    },
    specs: {
      zh: [{ label: "尺寸", value: "14 × 14 mm" }, { label: "供电", value: "5–28 V DC" }, { label: "出厂设置", value: "TTL · 1 Mbps · ID 1" }],
      en: [{ label: "Footprint", value: "14 × 14 mm" }, { label: "Supply", value: "5–28 V DC" }, { label: "Factory settings", value: "TTL · 1 Mbps · ID 1" }]
    },
    links: { docs: "https://wiki.lygion.ai/reference/bus-devices/ttl-6dof-imu/" }
  },
  {
    slug: "ttl-encoder-e02",
    module: "bus-devices",
    status: "available",
    image: "/product-pages/TTL-Encoder-E02/assets/hero.webp",
    detailPath: {
      zh: "/product-pages/TTL-Encoder-E02/index.html",
      en: "/product-pages/TTL-Encoder-E02/en/index.html"
    },
    name: { zh: "TTL Encoder E02 绝对角度总线磁编码器", en: "TTL Encoder E02 Absolute Magnetic Encoder" },
    summary: {
      zh: "面向机器人关节与紧凑传动结构的 12bit 绝对角度、速度反馈方案。",
      en: "A 12-bit absolute angle and speed feedback device for robot joints and compact transmissions."
    },
    description: {
      zh: "断电不丢单圈绝对角度，可通过单线 TTL 总线连接多个编码器、舵机与灵影总线设备。",
      en: "Keeps single-turn absolute position across power cycles and connects over a single-wire TTL bus."
    },
    highlights: {
      zh: ["12bit 绝对角度", "单线 TTL 总线", "适合输出端反馈"],
      en: ["12-bit absolute angle", "Single-wire TTL bus", "For output-side feedback"]
    },
    specs: {
      zh: [
        { label: "定位", value: "总线磁编码器" },
        { label: "反馈", value: "角度 / 速度" },
        { label: "详情页", value: "静态资料包 HTML" }
      ],
      en: [
        { label: "Role", value: "Bus magnetic encoder" },
        { label: "Feedback", value: "Angle / speed" },
        { label: "Detail page", value: "Static HTML package" }
      ]
    }
  },
  {
    slug: "ttl-5264-8p-hub-a",
    module: "bus-devices",
    status: "available",
    image: "/product-pages/TTL-5264-8P-Hub-A/assets/hub-hero.webp",
    detailPath: {
      zh: "/product-pages/TTL-5264-8P-Hub-A/index.html",
      en: "/product-pages/TTL-5264-8P-Hub-A/en/index.html"
    },
    name: { zh: "TTL-5264 8P Hub (A) 总线分线板", en: "TTL-5264 8P Hub (A)" },
    summary: {
      zh: "把一条 TTL 总线整理成 8 路 5264-3P 设备接口，并统一供电入口、级联通信和安装结构。",
      en: "Expands one TTL bus into eight 5264-3P device ports with organized power input, cascade communication, and mounting."
    },
    description: {
      zh: "适合 Lygion 步进电机驱动板、兼容飞特总线舵机和其他 5264-3P TTL 设备。",
      en: "Suitable for Lygion stepper drivers, compatible bus servos, and other 5264-3P TTL devices."
    },
    highlights: {
      zh: ["8 路 5264-3P 接口", "总线分线与供电整理", "适合多设备布线"],
      en: ["Eight 5264-3P ports", "Bus and power organization", "For multi-device wiring"]
    },
    specs: {
      zh: [
        { label: "定位", value: "TTL 总线 Hub" },
        { label: "接口", value: "8 路 5264-3P" },
        { label: "详情页", value: "静态资料包 HTML" }
      ],
      en: [
        { label: "Role", value: "TTL bus hub" },
        { label: "I/O", value: "8 x 5264-3P" },
        { label: "Detail page", value: "Static HTML package" }
      ]
    }
  },
  {
    slug: "hc-1-25-8p-hub-a",
    module: "bus-devices",
    status: "available",
    image: "/product-pages/HC-1.25-8P-Hub-A/assets/hub-hero.webp",
    detailPath: {
      zh: "/product-pages/HC-1.25-8P-Hub-A/index.html",
      en: "/product-pages/HC-1.25-8P-Hub-A/en/index.html"
    },
    name: { zh: "HC-1.25_8P_Hub_(A) 总线设备分线板", en: "HC-1.25 8P Hub (A)" },
    summary: {
      zh: "面向 HC-1.25-3P 总线舵机的 8 路并联分线与紧凑安装 Hub。",
      en: "A compact 8-port hub for HC-1.25-3P TTL bus servo wiring."
    },
    description: {
      zh: "提供 8 路并联输出、板对板通信与供电接入，适合狭小空间里的高密度接线整理。",
      en: "Provides eight parallel outputs, board-to-board communication, and power access for dense wiring in tight spaces."
    },
    highlights: {
      zh: ["8 路并联输出", "HC-1.25-3P 接口", "细长紧凑板型"],
      en: ["Eight parallel outputs", "HC-1.25-3P interface", "Slim compact board"]
    },
    specs: {
      zh: [
        { label: "定位", value: "TTL 舵机分线板" },
        { label: "接口", value: "8 路 HC-1.25-3P" },
        { label: "详情页", value: "静态资料包 HTML" }
      ],
      en: [
        { label: "Role", value: "TTL servo hub" },
        { label: "I/O", value: "8 x HC-1.25-3P" },
        { label: "Detail page", value: "Static HTML package" }
      ]
    }
  },
  {
    slug: "robot-driver-esp32s3-lite",
    module: "bus-devices",
    status: "available",
    image: "/product-pages/Robot-Driver-ESP32S3-Lite/assets/hero-system.webp",
    detailPath: {
      zh: "/product-pages/Robot-Driver-ESP32S3-Lite/index.html",
      en: "/product-pages/Robot-Driver-ESP32S3-Lite/en/index.html"
    },
    name: { zh: "Robot Driver with ESP32S3 Lite 机器人下位机控制板", en: "Robot Driver with ESP32S3 Lite" },
    summary: {
      zh: "集成 Web 控制台、本地按键交互、动作任务文件和上位机 JSON 通信的一体化机器人控制板。",
      en: "An ESP32-S3 robot controller with Web console, local controls, task files, and host JSON communication."
    },
    description: {
      zh: "把本地控制、无线接入、任务文件、执行器总线和上位机接口做成可直接部署的整板方案。",
      en: "Combines local control, wireless access, task scripts, actuator buses, and host interfaces into a deployable board."
    },
    highlights: {
      zh: ["浏览器直控", "动作任务脚本", "多总线执行器接入"],
      en: ["Browser-based control", "Action task scripts", "Multi-bus actuator access"]
    },
    specs: {
      zh: [
        { label: "定位", value: "机器人下位机控制板" },
        { label: "主控", value: "ESP32-S3" },
        { label: "详情页", value: "静态资料包 HTML" }
      ],
      en: [
        { label: "Role", value: "Robot sub-controller board" },
        { label: "Controller", value: "ESP32-S3" },
        { label: "Detail page", value: "Static HTML package" }
      ]
    }
  },
  {
    slug: "lyo-d42",
    module: "robot-systems",
    status: "prototype",
    image: "/product-pages/Lyo-D42/assets/chassis.webp",
    detailPath: {
      zh: "/product-pages/Lyo-D42/index.html",
      en: "/product-pages/Lyo-D42/en/index.html"
    },
    name: { zh: "Lyo-D42 差速转向移动开发平台", en: "Lyo-D42 Differential-Drive Development Platform" },
    summary: {
      zh: "双轮差速底盘，顶部导轨可安装摄像头和随车电脑。支持手机网页遥控，也可通过 USB 或 CAN 编程控制。",
      en: "A differential-drive chassis with rails for a camera or onboard computer. Drive from a phone or control it over USB or CAN."
    },
    description: {
      zh: "手机连上底盘热点即可查看轮速、测试移动。用 USB CDC 或 CAN 接入上位机后，可以运行 Python、Rust 例程，或用 USB 摄像头搭建浏览器遥控台。",
      en: "Check wheel speeds and try the driving controls from a phone. Connect a host over USB CDC or CAN to use the Python or Rust examples, or add a USB camera for browser teleoperation."
    },
    highlights: {
      zh: ["网页驾驶与轮速反馈", "USB CDC 与 CAN 上位机接口", "20 系导轨安装上装"],
      en: ["Browser driving and wheel feedback", "USB CDC and CAN host interfaces", "20-series mounting rails"]
    },
    specs: {
      zh: [
        { label: "外壳尺寸", value: "约 207 × 197.6 × 86.5 mm" },
        { label: "底盘重量", value: "约 2.65 kg，不含电池" },
        { label: "静态承载", value: "底盘静止时可达 50 kg" },
        { label: "行驶负载参考", value: "平整硬地上参考值为 15 kg。实际可用负载取决于坡度、地面材质和平整度。软地毯受压下陷，会增大滚动阻力。" },
        { label: "直线速度（固件设定）", value: "约 0.001–0.50 m/s，网页调速、定距与定角最低为 0.005 m/s" },
        { label: "电池工作电压", value: "15–21 V" }
      ],
      en: [
        { label: "Enclosure", value: "Approx. 207 × 197.6 × 86.5 mm" },
        { label: "Chassis weight", value: "Approx. 2.65 kg without battery" },
        { label: "Static payload", value: "Up to 50 kg with the chassis stationary" },
        { label: "Moving payload reference", value: "15 kg on level, hard ground. Capacity varies with slope, surface material and evenness." },
        { label: "Straight-line speed (firmware target)", value: "Approx. 0.001–0.50 m/s. Web speed settings and fixed-distance or fixed-angle moves start at 0.005 m/s." },
        { label: "Battery operating range", value: "15–21 V" }
      ]
    },
    links: { docs: "https://wiki.lygion.ai/reference/robots/lyo-d42/", github: "https://github.com/LygionOrganization/lyo-d42" }
  },
  {
    slug: "linkarm-lt",
    module: "robot-systems",
    status: "available",
    image: "/product-pages/LinkArm-LT/assets/01-hero.webp",
    detailPath: {
      zh: "/product-pages/LinkArm-LT/index.html",
      en: "/product-pages/LinkArm-LT/en/index.html"
    },
    name: { zh: "LinkArm-LT 并联机械臂", en: "LinkArm-LT Parallel Robot Arm" },
    summary: {
      zh: "面向移动底盘集成的并联机械臂，内置 ESP32-S3 下位机驱动板与跨平台 Web 应用。",
      en: "A parallel robot arm for mobile base integration, with a built-in ESP32-S3 controller and cross-platform Web App."
    },
    description: {
      zh: "特殊结构带来更高负载稳定性与更低负载温升，可使用电脑、手机或平板完成基础调试。",
      en: "Its parallel linkage improves load stability and reduces servo heat, while browser control and JSON interfaces simplify integration."
    },
    highlights: {
      zh: ["面向移动底盘", "内置 ESP32-S3 下位机", "跨平台 Web 应用"],
      en: ["Built for mobile robots", "Built-in ESP32-S3 controller", "Cross-platform Web App"]
    },
    specs: {
      zh: [
        { label: "定位", value: "移动底盘并联机械臂" },
        { label: "结构", value: "并联结构" },
        { label: "下位机", value: "内置 ESP32-S3 驱动板" }
      ],
      en: [
        { label: "Role", value: "Parallel arm for mobile robots" },
        { label: "Structure", value: "Parallel linkage" },
        { label: "Controller", value: "Built-in ESP32-S3 board" }
      ]
    }
  },
  {
    slug: "linkarm-m",
    module: "robot-systems",
    status: "available",
    image: "/product-pages/LinkArm-M/assets/01-hero.webp",
    detailPath: {
      zh: "/product-pages/LinkArm-M/index.html",
      en: "/product-pages/LinkArm-M/en/index.html"
    },
    name: { zh: "LinkArm-M 并联机械臂模组", en: "LinkArm-M Parallel Arm Module" },
    summary: {
      zh: "面向移动底盘集成的并联机械臂模组，提供 USB 接口和开源例程，易于集成到各类控制器中。",
      en: "A 3+1 DOF parallel arm module for mobile base integration with CLI and Python SDK support."
    },
    description: {
      zh: "保留与 LinkArm-LT 相同的结构优势，适合已有控制器、驱动方案或整机控制架构的团队。",
      en: "Designed for teams that already have a controller or system architecture, with USB connectivity and open Python examples for integration."
    },
    highlights: {
      zh: ["面向移动底盘", "并联结构更稳定", "控制硬件自由选型"],
      en: ["3+1 DOF parallel structure", "USB serial host control", "Open Python SDK"]
    },
    specs: {
      zh: [
        { label: "定位", value: "移动底盘机械臂模组" },
        { label: "结构", value: "并联结构" },
        { label: "下位机", value: "不含 ESP32-S3 驱动板" }
      ],
      en: [
        { label: "Role", value: "Robotic arm module" },
        { label: "Control", value: "CLI / Python SDK / JSON" },
        { label: "Controller", value: "External controller required" }
      ]
    }
  },
  createOpenProject({
    slug: "3d3s-chassis",
    folder: "3d3s-chassis",
    image: "assets/3d3s-chassis.webp",
    name: { zh: "3D3S 全向底盘", en: "3D3S Omnidirectional Chassis" }
  }),
  createOpenProject({
    slug: "4wd-aluminum-profile-chassis",
    folder: "4wd-aluminum-profile-chassis",
    image: "assets/4wd-aluminum-profile-chassis.webp",
    name: { zh: "四驱铝型材底盘", en: "4WD Aluminum Profile Chassis" }
  }),
  createOpenProject({
    slug: "4wd-sheet-metal-chassis",
    folder: "4wd-sheet-metal-chassis",
    image: "assets/4wd-sheet-metal-chassis.webp",
    name: { zh: "四驱钣金底盘", en: "4WD Sheet Metal Chassis" }
  }),
  createOpenProject({
    slug: "5-plus-1-dof-robotic-arm",
    folder: "5-plus-1-dof-robotic-arm",
    image: "assets/5-plus-1-dof-robotic-arm.webp",
    name: { zh: "5+1 自由度机械臂", en: "5+1 DOF Robotic Arm" }
  }),
  createOpenProject({
    slug: "6x6-rover",
    folder: "6x6-rover",
    image: "assets/6x6-rover.webp",
    name: { zh: "6×6 移动机器人", en: "6×6 Rover" }
  }),
  createOpenProject({
    slug: "open-leader-arm",
    folder: "open-leader-arm",
    image: "assets/open-leader-arm.webp",
    name: { zh: "Open Leader Arm", en: "Open Leader Arm" }
  }),
  createOpenProject({
    slug: "self-locking-gripper",
    folder: "self-locking-gripper",
    image: "assets/self-locking-gripper.webp",
    name: { zh: "自锁夹爪", en: "Self-Locking Gripper" }
  }),
  createOpenProject({
    slug: "two-wheel-balancing-chassis",
    folder: "two-wheel-balancing-chassis",
    image: "assets/two-wheel-balancing-chassis.webp",
    name: { zh: "两轮平衡底盘", en: "Two-Wheel Balancing Chassis" }
  })
];

export function getModule(id: ModuleId) {
  return modules.find((module) => module.id === id);
}

export function getProductsByModule(id: ModuleId, lang?: Language) {
  return products.filter((product) => product.module === id && (!lang || !product.languages || product.languages.includes(lang)));
}

export function getProductDetailPath(product: Product, lang: Language) {
  if (!product.detailPath) {
    return `/${lang}/products/${product.slug}/`;
  }

  return typeof product.detailPath === "string" ? product.detailPath : product.detailPath[lang];
}
