"""Very small calculator module used for automated testing.
"""

def add(a, b):
    """Return sum of two numbers."""
    return a + b


def subtract(a, b):
    """Return a - b."""
    return a - b


if __name__ == '__main__':
    print('2 + 3 =', add(2, 3))
