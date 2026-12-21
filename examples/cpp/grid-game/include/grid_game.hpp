#pragma once

#include <string>
#include <vector>

namespace grid_game {

struct Position {
    int x{};
    int y{};
    friend bool operator==(const Position&, const Position&) = default;
};

enum class MoveResult {
    moved,
    blocked_by_wall,
    blocked_by_obstacle,
    already_won
};

class GridGame {
public:
    GridGame(int width, int height, Position start, Position goal,
             std::vector<Position> obstacles);

    [[nodiscard]] MoveResult move(int dx, int dy);
    [[nodiscard]] Position player_position() const noexcept;
    [[nodiscard]] bool has_won() const noexcept;
    [[nodiscard]] std::string render() const;

private:
    [[nodiscard]] bool inside(Position position) const noexcept;
    [[nodiscard]] bool is_obstacle(Position position) const noexcept;

    int width_;
    int height_;
    Position player_;
    Position goal_;
    std::vector<Position> obstacles_;
    bool won_{false};
};

} // namespace grid_game
