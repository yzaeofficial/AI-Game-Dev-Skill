#include "grid_game.hpp"

#include <iostream>
#include <vector>

int main() {
    using grid_game::GridGame;
    using grid_game::MoveResult;
    using grid_game::Position;

    GridGame game{5, 4, Position{0, 0}, Position{4, 3},
                  std::vector<Position>{{2, 1}, {2, 2}}};

    std::cout << "Grid Game\n"
              << "Move with W/A/S/D. Reach G; avoid #. Press Q to quit.\n\n"
              << game.render();

    char command{};
    while (!game.has_won() && std::cin >> command) {
        if (command == 'q' || command == 'Q') break;

        int dx = 0;
        int dy = 0;
        switch (command) {
        case 'w': case 'W': dy = -1; break;
        case 's': case 'S': dy = 1; break;
        case 'a': case 'A': dx = -1; break;
        case 'd': case 'D': dx = 1; break;
        default:
            std::cout << "Unknown command. Use W/A/S/D or Q.\n";
            continue;
        }

        const MoveResult result = game.move(dx, dy);
        if (result == MoveResult::blocked_by_wall)
            std::cout << "The grid boundary blocks that move.\n";
        else if (result == MoveResult::blocked_by_obstacle)
            std::cout << "An obstacle blocks that move.\n";

        std::cout << game.render();
    }

    std::cout << (game.has_won() ? "You reached the goal.\n" : "Game ended.\n");
    return 0;
}
