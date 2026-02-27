let choice;
let squads = [
  { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

  { id: 2, name: "Tran Van B", goals: 5, position: "MF" },

  { id: 3, name: "Le Van C", goals: 0, position: "DF" },

  { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

  { id: 5, name: "Dang Van E", goals: 0, position: "GK" },
];

/**
 * Hàm hiển thị danh sách cầu thủ
 * @param {*} squads  Mảng chứa danh sách cầu thủ
 * @author NDTUYEN (26/02/2026)
 */

const renderData = (squads) => {
  squads.forEach((squad) => {
    console.log(
      `Mã [${squad.id}] - [${squad.name}] ([${squad.position}]): [${squad.goals}] bàn`,
    );
  });
};

/**
 * Hàm thêm mới cầu thủ
 * @param {*} squads Mảng chứa danh sách cầu thủ cần thêm
 * @param {*} player Thông tin cầu thủ cần thêm
 */

const createPlayer = (squads, player) => {
  // Thêm phần tử vào đầu mảng
  squads.push(player);
};

/**
 *
 * @param {*} squads
 * @param {*} id
 */

const findPlayer = (squads, id) => {
  const player = squads.find((player) => player.id === id);
  return player;
};

const updateGoal = (squads, id, goals) => {
  console.log(squads, id, goals);
  // Tìm kiếm vì trí cảu phần tử trong mảng
  const playerIndex = squads.findPlayer((player) => player.id === id);

  if (playerIndex !== -1) {
    // Tìm thấy
    squads[playerIndex].goals = goals;
    alert(
      `Đã cập nhật bàn thắng cho cầu thủ ${squads[playerIndex].name} thành ${goals}`,
    );
  } else {
    console.log("Không tìm thấy cầu thủ");
  }
};

const deletePlayer = (squad) => {
  let id = Number(prompt("Nhập ID cần xóa:"));

  let index = squad.findIndex((player) => player.id === id);

  if (index === -1) {
    console.log("Không tìm thấy cầu thủ");
  } else {
    console.log("Đã xóa: " + squad[index].name);
    squad.splice(index, 1);
  }
};

do {
  choice = +prompt(`
    --- FOOTBALL MANAGER PRO ---
        1. Xem đội hình
        2. Thêm cầu thủ
        3. Tìm kiếm (theo ID)
        4. Cập nhật bàn thắng
        5. Xóa cầu thủ (Chuyển nhượng)
        0. Thoát`);
  switch (choice) {
    case 1:
      console.log("Danh sách cầu thủ:");
      renderData(squads);
      break;
    case 2:
      // Lấy thông tin từ người dùng
      const name = prompt("Nhập tên cầu thủ:");
      const goals = +prompt("Số bàn thắng: ");
      const position = prompt("Nhập tên vị trí: ");
      const id = squads.length + 1;

      // Gom tất cả các thông tin trên thành 1 đối tượng
      const newPlayer = {
        id,
        name,
        position,
        goals,
      };
      // Validate dữ liệu

      // Gọi hàm
      createPlayer(squads, newPlayer);
      alert("Thêm cầu thủ thành công");
      break;
    case 3:
      const playerId = +prompt("Nhập id cần tìm kiếm:");
      const result = findPlayer(squads, playerId);

      if (result) {
        console.log(
          `Mã [${result.id}] - [${result.name}] ([${result.position}]): [${result.goals}] bàn`,
        );
      } else {
        console.log("Không tìm thấy");
      }
      break;
    case 4:
      const playerIdUpdateGoals = +prompt(
        "Nhập ID cầu thủ cần cập nhật bàn thắng:",
      );
      updateGoals(squad, playerIdUpdateGoals);
      break;
    case 5:
      deletePlayer(squad);
      break;
    case 0:
      alert("Thoát chương trình");
      break;
    default:
      alert("Lựa chọn không hợp lệ");
      break;
  }
} while (choice !== 0);
