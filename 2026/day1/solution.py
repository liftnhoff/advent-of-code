#!/usr/bin/env python3

def main():
    # input_file = "test-input.txt"
    input_file = "input.txt"
    values = []
    with open(input_file) as fid:
        for line in fid:
            values.append(int(line.strip()))

    counts = {}
    for value in values:
        if value in counts:
            counts[value] += 1
        else:
            counts[value] = 1

    limit = 3
    most_common = []
    for value, count in sorted(counts.items(), key=lambda x: x[1], reverse=True):
        most_common.append(value)
        if len(most_common) >= limit:
            break

    answer = 1
    for mc in most_common:
        answer *= mc
    print(answer)

    least_common = []
    for value, count in sorted(counts.items(), key=lambda x: x[1], reverse=False):
        least_common.append(value)
        if len(least_common) >= limit:
            break

    answer = 1
    for lc in least_common:
        answer *= lc
    print(answer)

if __name__ == '__main__':
    main()
