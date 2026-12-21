#include "grid_game.hpp"

#include <cstdlib>
#include <iostream>
#include <stdexcept>
#include <string>

namespace {
int failures = 0;

void expect(const bool condition, const std::string& message) {
    if (!condition) {
        ++failures;
        std::cerr << "FAIL: " << message << '\n';
    }
}

template <typename Function>
void expect_throws(Function&& function, const std::string& message) {
    try {
        function();
        expect(false, message);
    } catch (const std::invalid_argument&) {
        expect(true, message);
    }
}

void test_valid_move() {
    grid_game::GridGame game{3, 3, {0, 0}, {2, 2}, {}};
    expect(game.move(1, 0) == grid_game::MoveResult::moved, "valid move returns moved");
    expect(game.player_position() == grid_game::Position{1, 0}, "valid move updates position");
}

void test_wall() {
    grid_game::GridGame game{2, 2, {0, 0}, {1, 1}, {}};
    expect(game.move(-1, 0) == grid_game::MoveResult::blocked_by_wall, "wall blocks movement");
    expect(game.player_position() == grid_game::Position{0, 0}, "wall collision preserves position");
}

void test_obstacle() {
    grid_game::GridGame game{3, 3, {0, 0}, {2, 2}, {{1, 0}}};
    expect(game.move(1, 0) == grid_game::MoveResult::blocked_by_obstacle,
           "obstacle blocks movement");
    expect(game.player_position() == grid_game::Position{0, 0},
           "obstacle collision preserves position");
}

void test_goal() {
    grid_game::GridGame game{2, 1, {0, 0}, {1, 0}, {}};
    expect(game.move(1, 0) == grid_game::MoveResult::moved, "goal cell is reachable");
    expect(game.has_won(), "reaching goal sets win state");
    expect(game.move(-1, 0) == grid_game::MoveResult::already_won,
           "movement is rejected after winning");
}

void test_invalid_inputs() {
    expect_throws([] { grid_game::GridGame game{0, 2, {0, 0}, {0, 1}, {}}; },
                  "non-positive grid width is rejected");
    expect_throws([] { grid_game::GridGame game{2, 2, {-1, 0}, {1, 1}, {}}; },
                  "out-of-grid start is rejected");
    expect_throws([] {
        grid_game::GridGame game{2, 2, {0, 0}, {1, 1}, {}};
        (void)game.move(2, 0);
    }, "multi-cell move is rejected");
}
}

int main() {
    test_valid_move();
    test_wall();
    test_obstacle();
    test_goal();
    test_invalid_inputs();

    if (failures != 0) {
        std::cerr << failures << " test(s) failed.\n";
        return EXIT_FAILURE;
    }
    std::cout << "All tests passed.\n";
    return EXIT_SUCCESS;
}
