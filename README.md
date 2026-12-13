# Task 4 - Vehicle-to-Lane Distance

Implements Leonid's Group B Task 4:
- shortest vehicle-to-lane distance in the XY road plane
- nearest-lane assignment
- `Vehicle_lane` output
- vehicle count per lane

Run tests:
`python test_lane_distance.py`

Run sample:
`python lane_distance.py sample_lane_input.json sample_lane_output.json --max-lane-distance 2.0`

For the real March 28 dataset, replace the synthetic vehicle and lane coordinates with
actual auto-labeler/VeloView coordinates in the same coordinate system and units.
The code accepts lane centerline `points`, or matching `left_boundary` and
`right_boundary` points and derives the centerline.

The remaining project-validation step is to run this on real March 28 frames and
visually verify the lane assignments.
