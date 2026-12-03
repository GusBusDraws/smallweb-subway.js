import copy
import json
from pathlib import Path

import data_backup


class NewData():
    def __init__(self, data_path=None, use_backup_data=False):
        self.new_data = {}
        self.load_data(path=data_path, use_backup=use_backup_data)
        self.nodes = self.data["nodes"]
        self.lines = self.data["lines"]
        self.edges = self.data["edges"]


    def load_data(self, path="data.json", use_backup=False):
        if not use_backup:
            with open(path, "r") as file:
                self.data = json.load(file)
                print(f"{path} loaded.")
        else:
            self.data = data_backup.load()
            print("Backup data loaded.")


    def get_nodes_by_line(self, line):
        return [
            node for _name, node in self.nodes.items()
            if _name.startswith(line)
        ]

    def remake_edges(self):
        self.new_data["edges"] = []
        for i in range(1, len(self.new_data["nodes"])):
            name_i = list(self.new_data["nodes"].keys())[i]
            node_i = self.new_data["nodes"][name_i]
            line_i = node_i["line"]
            name_prev = list(self.new_data["nodes"].keys())[i - 1]
            node_prev = self.new_data["nodes"][name_prev]
            line_prev = node_prev["line"]
            if line_prev == line_i:
                # Add an edge to connect this node to the previous node
                self.new_data["edges"].append(
                    {line_i: [name_prev, name_i]}
                )
            else:
                # Add a final edge to connects the final node to the first node
                # (making a loop)
                self.new_data["edges"].append(
                    {line_prev: [name_prev, f"{line_prev}00"]}
                )

        # Complete the final line's loop
        self.new_data["edges"].append(
            {line_i: [name_i, f"{line_i}00"]}
        )

    def add_node(self, after=None, x=100, y=100):
        if after is None:
            raise ValueError(
                "Pass the name of the node after which the new node will be placed."
            )
        self.new_data["nodes"] = copy.deepcopy(self.nodes)
        line = after[:2]
        n_new = int(after[2:]) + 1
        for node_i in self.get_nodes_by_line(line):
            name_i = node_i["name"]
            n_i = int(name_i[2:])
            if n_i == n_new:
                self.new_data["nodes"][name_i] = {}
                self.new_data["nodes"][name_i]["x"] = x
                self.new_data["nodes"][name_i]["y"] = y
                self.new_data["nodes"][name_i]["name"] = name_i
                self.new_data["nodes"][name_i]["line"] = line
                self.new_data["nodes"][name_i]["is_station"] = 0
                print(f"Added non-station node '{name_i}' at x, y = {x}, {y}")
            if n_i >= n_new:
                name_new = f"{line}{str(n_i + 1).zfill(2)}"
                self.new_data["nodes"][name_new] = self.nodes[name_i]
                self.new_data["nodes"][name_new]["name"] = name_new
                print(f"Updated node '{name_i}' to '{name_new}'")

        # Resort nodes so that added node is grouped with the rest of the nodes
        # on the same line before the edges are remade
        self.new_data["nodes"] = dict(sorted(self.new_data["nodes"].items()))
        self.new_data["lines"] = copy.deepcopy(self.data["lines"])
        self.remake_edges()

    def shift(self, x=0, y=0):
        if len(self.new_data) == 0:
            self.new_data["nodes"] = copy.deepcopy(self.nodes)
            self.new_data["lines"] = copy.deepcopy(self.lines)
            self.new_data["edges"] = copy.deepcopy(self.edges)
        else:
            self.nodes = copy.deepcopy(self.new_data["nodes"])

        for i in range(len(self.data["nodes"])):
            name_i = list(self.data["nodes"].keys())[i]
            x0 = self.data["nodes"][name_i]["x"]
            self.new_data["nodes"][name_i]["x"] = x0 + x
            y0 = self.data["nodes"][name_i]["y"]
            self.new_data["nodes"][name_i]["y"] = y0 + y

    def get_name_from_title(self, line, title):
        matching_nodes = [
            node for _name, node in self.nodes.items() if _name.startswith(line)
        ]
        names = [
            node["name"] for node in matching_nodes
            if "title" in node.keys() and node["title"] == title
        ]
        if len(names) == 0:
            raise ValueError(
                f"No node found on line '{line}' with title '{title}'"
            )
        return names[0]

    def get_name_by_ref(self, ref, add=1):
        line = ref[:2]
        ref_num = int(ref[2:])
        return line + str(ref_num + add).zfill(2)

    def print_json(self):
        # Print to JSON
        print(json.dumps(self.new_data, indent=2))

    def save_json(self, path="data.json"):
        with open(path, "w") as file:
            json.dump(self.new_data, file, indent=2)


def main():
    data = NewData(data_path="map-data.json")
    ref = data.get_name_from_title(line="dc", title="varve's art gallery")
    name = data.get_name_by_ref(ref, add=1)
    data.add_node(after=name, x=325, y=325)
    # data.shift(x=-25)
    data.save_json(path="map-data.json")
    # data.print_json()


if __name__ == "__main__":
    main()
