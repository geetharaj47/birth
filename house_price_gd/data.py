from __future__ import annotations

from dataclasses import dataclass
from typing import List, Tuple, Optional

import numpy as np
import pandas as pd


def generate_synthetic_housing_data(
    n_samples: int = 500,
    noise_std: float = 10000.0,
    random_state: Optional[int] = 42,
) -> pd.DataFrame:
    rng = np.random.default_rng(random_state)

    bedrooms = rng.integers(low=1, high=6, size=n_samples)
    area = rng.uniform(400, 3500, size=n_samples)  # square feet
    age = rng.uniform(0, 80, size=n_samples)  # years
    location_score = rng.uniform(0.0, 10.0, size=n_samples)

    # True underlying relationship
    base_price = 50000.0
    price = (
        base_price
        + 30000.0 * bedrooms
        + 200.0 * area
        - 1000.0 * age
        + 15000.0 * location_score
    )

    noise = rng.normal(0.0, noise_std, size=n_samples)
    price = price + noise

    df = pd.DataFrame(
        {
            "bedrooms": bedrooms,
            "area": area,
            "age": age,
            "location_score": location_score,
            "price": price,
        }
    )
    return df


def load_csv(path: str) -> pd.DataFrame:
    return pd.read_csv(path)


def train_test_split(
    df: pd.DataFrame,
    test_size: float = 0.2,
    random_state: Optional[int] = 42,
    shuffle: bool = True,
) -> Tuple[pd.DataFrame, pd.DataFrame]:
    if not 0.0 < test_size < 1.0:
        raise ValueError("test_size must be in (0,1)")
    n = len(df)
    indices = np.arange(n)
    if shuffle:
        rng = np.random.default_rng(random_state)
        rng.shuffle(indices)
    split = int(round(n * (1.0 - test_size)))
    train_idx = indices[:split]
    test_idx = indices[split:]
    return df.iloc[train_idx].reset_index(drop=True), df.iloc[test_idx].reset_index(drop=True)


def prepare_features(
    df: pd.DataFrame,
    feature_cols: List[str],
    target_col: str,
) -> Tuple[np.ndarray, np.ndarray]:
    X = df[feature_cols].to_numpy(dtype=float)
    y = df[target_col].to_numpy(dtype=float).reshape(-1)
    return X, y
